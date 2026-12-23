import contentData from './content.json';
import scribesData from '../../content/scribes-tiles.json';
import { CrosswordDirection, CrosswordEntry, CrosswordPuzzle } from './types';
import { shuffle } from '../../engine/services/randomizer';

export interface WordClueItem {
  word: string;
  clue: string;
  ref: string;
}

const BASE_PUZZLES = (contentData as { puzzles: CrosswordPuzzle[] }).puzzles;

/**
 * Full unique biblical word pool combining all 12 crossword themes + all 240 Scribe's Tiles clues.
 * Produces 300+ unique clue-bearing words for fresh, randomized crossword grids every play.
 */
export function buildFullCrosswordWordPool(): WordClueItem[] {
  const map = new Map<string, WordClueItem>();

  for (const puzzle of BASE_PUZZLES) {
    for (const e of puzzle.entries) {
      const clean = e.word.toUpperCase().replace(/[^A-Z]/g, '');
      if (clean.length >= 3 && clean.length <= 10 && !map.has(clean)) {
        map.set(clean, { word: clean, clue: e.clue, ref: e.ref });
      }
    }
  }

  for (const w of scribesData.words) {
    const clean = w.answer.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length >= 3 && clean.length <= 10 && !map.has(clean)) {
      map.set(clean, { word: clean, clue: w.clue, ref: w.ref });
    }
  }

  return Array.from(map.values());
}

const GLOBAL_POOL = buildFullCrosswordWordPool();

export function getCrosswordPoolSize(): number {
  return GLOBAL_POOL.length;
}

/**
 * Packs a list of words into a compact, strictly connected crossword grid.
 * Prevents collisions and accidental parallel word fusions.
 */
function tryPackWords(items: WordClueItem[]): { rows: number; cols: number; entries: CrosswordEntry[] } | null {
  if (items.length === 0) return null;

  const grid = new Map<string, string>();
  const keyOf = (r: number, c: number) => `${r},${c}`;
  const placed: CrosswordEntry[] = [];

  const canPlace = (word: string, r: number, c: number, dir: CrosswordDirection): number => {
    const dr = dir === 'down' ? 1 : 0;
    const dc = dir === 'across' ? 1 : 0;

    // Cells immediately before and after word must be empty
    if (grid.has(keyOf(r - dr, c - dc))) return -1;
    if (grid.has(keyOf(r + dr * word.length, c + dc * word.length))) return -1;

    let intersections = 0;
    const pr = dir === 'across' ? 1 : 0;
    const pc = dir === 'down' ? 1 : 0;

    for (let i = 0; i < word.length; i++) {
      const nr = r + dr * i;
      const nc = c + dc * i;
      const existing = grid.get(keyOf(nr, nc));
      if (existing !== undefined) {
        if (existing !== word[i]) return -1;
        intersections++;
      } else {
        // Perpendicular neighbors must be empty so words don't accidentally merge
        if (grid.has(keyOf(nr + pr, nc + pc)) || grid.has(keyOf(nr - pr, nc - pc))) {
          return -1;
        }
      }
    }

    return intersections;
  };

  const doPlace = (item: WordClueItem, r: number, c: number, dir: CrosswordDirection) => {
    const dr = dir === 'down' ? 1 : 0;
    const dc = dir === 'across' ? 1 : 0;
    for (let i = 0; i < item.word.length; i++) {
      grid.set(keyOf(r + dr * i, c + dc * i), item.word[i]);
    }
    placed.push({
      word: item.word,
      clue: item.clue,
      ref: item.ref,
      row: r,
      col: c,
      dir,
    });
  };

  // Start with first word horizontally
  doPlace(items[0], 0, 0, 'across');

  let remaining = items.slice(1);
  for (let pass = 0; pass < 3; pass++) {
    const stillRemaining: WordClueItem[] = [];
    for (const item of remaining) {
      let best: { r: number; c: number; dir: CrosswordDirection; score: number } | null = null;
      const gridEntries = Array.from(grid.entries());

      for (const [k, gch] of gridEntries) {
        const [gr, gc] = k.split(',').map(Number);
        for (let i = 0; i < item.word.length; i++) {
          if (item.word[i] !== gch) continue;
          for (const dir of ['across', 'down'] as CrosswordDirection[]) {
            const dr = dir === 'down' ? 1 : 0;
            const dc = dir === 'across' ? 1 : 0;
            const sr = gr - dr * i;
            const sc = gc - dc * i;
            const inter = canPlace(item.word, sr, sc, dir);
            if (inter < 1) continue;

            // Compute compact bounding box score
            let minR = sr;
            let maxR = sr + dr * (item.word.length - 1);
            let minC = sc;
            let maxC = sc + dc * (item.word.length - 1);
            for (const ek of grid.keys()) {
              const [er, ec] = ek.split(',').map(Number);
              if (er < minR) minR = er;
              if (er > maxR) maxR = er;
              if (ec < minC) minC = ec;
              if (ec > maxC) maxC = ec;
            }
            const h = maxR - minR + 1;
            const w = maxC - minC + 1;
            if (h > 12 || w > 11) continue;

            const score = inter * 40 - h * w - Math.abs(h - w) * 8 + Math.random() * 6;
            if (!best || score > best.score) {
              best = { r: sr, c: sc, dir, score };
            }
          }
        }
      }

      if (best) {
        doPlace(item, best.r, best.c, best.dir);
      } else {
        stillRemaining.push(item);
      }
    }
    remaining = stillRemaining;
  }

  let minR = Infinity;
  let maxR = -Infinity;
  let minC = Infinity;
  let maxC = -Infinity;
  for (const ek of grid.keys()) {
    const [er, ec] = ek.split(',').map(Number);
    if (er < minR) minR = er;
    if (er > maxR) maxR = er;
    if (ec < minC) minC = ec;
    if (ec > maxC) maxC = ec;
  }

  const normalized = placed.map((p) => ({
    ...p,
    row: p.row - minR,
    col: p.col - minC,
  }));

  return {
    rows: maxR - minR + 1,
    cols: maxC - minC + 1,
    entries: normalized,
  };
}

/**
 * Generates a fresh randomized Bible Crossword puzzle.
 * - If `themeId === 'mixed'`, draws randomly from the entire 300+ word biblical pool.
 * - Otherwise, blends the theme's core words (shuffled) with related words from the global pool
 *   so replaying the same theme produces a brand-new set of words and a brand-new layout every time!
 */
export function generateDynamicCrossword(
  themeId: string,
  targetWordCount: number = 9
): CrosswordPuzzle {
  const base = BASE_PUZZLES.find((p) => p.id === themeId);
  const isMixed = themeId === 'mixed' || !base;

  let candidatePool: WordClueItem[];
  if (isMixed) {
    candidatePool = shuffle(GLOBAL_POOL).slice(0, Math.max(targetWordCount + 12, 22));
  } else {
    const themeWords: WordClueItem[] = shuffle(
      base.entries.map((e) => ({
        word: e.word.toUpperCase().replace(/[^A-Z]/g, ''),
        clue: e.clue,
        ref: e.ref,
      }))
    );
    const themeWordSet = new Set(themeWords.map((w) => w.word));
    const freshExtras = shuffle(GLOBAL_POOL.filter((w) => !themeWordSet.has(w.word))).slice(0, 14);
    // Keep ~5 shuffled theme anchor words + ~10 shuffled cross-Scripture words so every replay feels fresh yet thematic!
    candidatePool = [...themeWords.slice(0, 5), ...freshExtras.slice(0, 6), ...themeWords.slice(5)];
  }

  let bestPacked: { rows: number; cols: number; entries: CrosswordEntry[] } | null = null;
  let bestRank = -Infinity;

  for (let attempt = 0; attempt < 24; attempt++) {
    const subset = shuffle(candidatePool).slice(0, targetWordCount + 4);
    const packed = tryPackWords(subset);
    if (!packed) continue;
    const count = packed.entries.length;
    const area = packed.rows * packed.cols;
    const rank = count * 100 - area - Math.abs(packed.rows - packed.cols) * 12;
    if (rank > bestRank) {
      bestRank = rank;
      bestPacked = packed;
    }
    if (count >= targetWordCount && packed.rows <= 11 && packed.cols <= 11) {
      break;
    }
  }

  // Fallback to base puzzle if packing ever failed
  if (!bestPacked || bestPacked.entries.length < 5) {
    return base || BASE_PUZZLES[0];
  }

  // Trim cleanly if more than targetWordCount? Keeping 8-10 connected words gives a rich grid
  return {
    id: `${isMixed ? 'mixed' : base.id}-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    title: isMixed ? 'Mixed Scripture' : base.title,
    subtitle: isMixed
      ? `Fresh randomized puzzle drawn from ${GLOBAL_POOL.length}+ biblical words.`
      : base.subtitle,
    scripture: isMixed ? 'Genesis – Revelation' : base.scripture,
    difficulty: isMixed ? 'Medium' : base.difficulty,
    rows: bestPacked.rows,
    cols: bestPacked.cols,
    entries: bestPacked.entries,
  };
}
