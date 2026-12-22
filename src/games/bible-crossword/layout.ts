import { CrosswordCellMeta, CrosswordDirection, CrosswordPuzzle, NumberedClue } from './types';

export interface CompiledCrossword {
  puzzle: CrosswordPuzzle;
  cells: Map<string, CrosswordCellMeta>;
  acrossClues: NumberedClue[];
  downClues: NumberedClue[];
  allClues: NumberedClue[];
}

export function cellKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function compileCrossword(puzzle: CrosswordPuzzle): CompiledCrossword {
  const cells = new Map<string, CrosswordCellMeta>();

  // 1. Populate all active cells
  for (const entry of puzzle.entries) {
    const dr = entry.dir === 'down' ? 1 : 0;
    const dc = entry.dir === 'across' ? 1 : 0;
    for (let i = 0; i < entry.word.length; i++) {
      const r = entry.row + dr * i;
      const c = entry.col + dc * i;
      const key = cellKey(r, c);
      if (!cells.has(key)) {
        cells.set(key, {
          key,
          row: r,
          col: c,
          solution: entry.word[i].toUpperCase(),
        });
      }
    }
  }

  // 2. Assign standard crossword clue numbers (reading order: top-to-bottom, left-to-right)
  const startsMap = new Map<string, { across?: typeof puzzle.entries[0]; down?: typeof puzzle.entries[0] }>();
  for (const entry of puzzle.entries) {
    const key = cellKey(entry.row, entry.col);
    const existing = startsMap.get(key) || {};
    existing[entry.dir] = entry;
    startsMap.set(key, existing);
  }

  const acrossClues: NumberedClue[] = [];
  const downClues: NumberedClue[] = [];
  let currentNumber = 1;

  for (let r = 0; r < puzzle.rows; r++) {
    for (let c = 0; c < puzzle.cols; c++) {
      const key = cellKey(r, c);
      const start = startsMap.get(key);
      if (!start) continue;

      const meta = cells.get(key);
      if (meta) meta.number = currentNumber;

      if (start.across) {
        const clueKey = `${currentNumber}-across`;
        const clueCells: string[] = [];
        for (let i = 0; i < start.across.word.length; i++) {
          const ck = cellKey(r, c + i);
          clueCells.push(ck);
          const cm = cells.get(ck);
          if (cm) cm.acrossClueKey = clueKey;
        }
        acrossClues.push({
          ...start.across,
          number: currentNumber,
          key: clueKey,
          cells: clueCells,
        });
      }

      if (start.down) {
        const clueKey = `${currentNumber}-down`;
        const clueCells: string[] = [];
        for (let i = 0; i < start.down.word.length; i++) {
          const ck = cellKey(r + i, c);
          clueCells.push(ck);
          const cm = cells.get(ck);
          if (cm) cm.downClueKey = clueKey;
        }
        downClues.push({
          ...start.down,
          number: currentNumber,
          key: clueKey,
          cells: clueCells,
        });
      }

      currentNumber++;
    }
  }

  return {
    puzzle,
    cells,
    acrossClues,
    downClues,
    allClues: [...acrossClues, ...downClues],
  };
}

export function getClueForCell(
  compiled: CompiledCrossword,
  key: string,
  preferredDir: CrosswordDirection
): NumberedClue | undefined {
  const meta = compiled.cells.get(key);
  if (!meta) return undefined;
  const preferredKey = preferredDir === 'across' ? meta.acrossClueKey : meta.downClueKey;
  const fallbackKey = preferredDir === 'across' ? meta.downClueKey : meta.acrossClueKey;
  const targetKey = preferredKey || fallbackKey;
  return compiled.allClues.find((c) => c.key === targetKey);
}
