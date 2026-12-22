import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Lightbulb, Check, ChevronLeft, ChevronRight, Delete, RotateCcw } from 'lucide-react';
import { CrosswordDirection, CrosswordPuzzle, NumberedClue } from './types';
import { cellKey, compileCrossword, getClueForCell } from './layout';
import { soundManager } from '../../engine/services/audio';
import { useTheme } from '../../theme/ThemeContext';
import { fireConfettiBurst } from '../../components/ui/StreakCelebration';

export interface CrosswordBoardProps {
  puzzle: CrosswordPuzzle;
  onProgress?: (solvedWords: number, totalWords: number, score: number, completed: boolean) => void;
  onComplete?: (score: number, hintsUsed: number, solvedWords: number) => void;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const CrosswordBoard: React.FC<CrosswordBoardProps> = ({
  puzzle,
  onProgress,
  onComplete,
}) => {
  const { triggerHaptic } = useTheme();
  const compiled = useMemo(() => compileCrossword(puzzle), [puzzle]);

  const [entries, setEntries] = useState<Record<string, string>>({});
  const [hintedCells, setHintedCells] = useState<Set<string>>(() => new Set());
  const [wrongCells, setWrongCells] = useState<Set<string>>(() => new Set());
  const [selectedCell, setSelectedCell] = useState<string>('');
  const [direction, setDirection] = useState<CrosswordDirection>('across');
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  // Reset board when puzzle changes
  useEffect(() => {
    const firstClue = compiled.acrossClues[0] || compiled.downClues[0];
    setEntries({});
    setHintedCells(new Set());
    setWrongCells(new Set());
    setHintsUsed(0);
    setIsSolved(false);
    if (firstClue) {
      setSelectedCell(firstClue.cells[0]);
      setDirection(firstClue.dir);
    }
  }, [compiled]);

  const activeClue: NumberedClue | undefined = useMemo(() => {
    if (!selectedCell) return compiled.allClues[0];
    return getClueForCell(compiled, selectedCell, direction);
  }, [compiled, selectedCell, direction]);

  const activeCellSet = useMemo(() => new Set(activeClue?.cells || []), [activeClue]);

  // Compute solved words & score
  const evaluateState = useCallback(
    (nextEntries: Record<string, string>, nextHints: number) => {
      let solvedWords = 0;
      const solvedWordKeys = new Set<string>();

      for (const clue of compiled.allClues) {
        const allMatch = clue.cells.every((ck) => {
          const meta = compiled.cells.get(ck);
          return meta && (nextEntries[ck] || '').toUpperCase() === meta.solution;
        });
        if (allMatch) {
          solvedWords++;
          solvedWordKeys.add(clue.key);
        }
      }

      const completed = solvedWords === compiled.allClues.length && compiled.allClues.length > 0;
      const baseScore = solvedWords * 100;
      const score = Math.max(0, baseScore - nextHints * 25 + (completed ? 200 : 0));

      return { solvedWords, solvedWordKeys, completed, score };
    },
    [compiled]
  );

  const { solvedWords, solvedWordKeys, score } = useMemo(
    () => evaluateState(entries, hintsUsed),
    [entries, hintsUsed, evaluateState]
  );

  const solvedCellSet = useMemo(() => {
    const s = new Set<string>();
    for (const clue of compiled.allClues) {
      if (solvedWordKeys.has(clue.key)) {
        clue.cells.forEach((ck) => s.add(ck));
      }
    }
    return s;
  }, [compiled, solvedWordKeys]);

  const applyLetter = useCallback(
    (letter: string) => {
      if (isSolved || !selectedCell || !activeClue) return;
      const clean = letter.toUpperCase().replace(/[^A-Z]/g, '');
      if (!clean) return;

      triggerHaptic('selection');
      const nextEntries = { ...entries, [selectedCell]: clean };
      setEntries(nextEntries);
      if (wrongCells.has(selectedCell)) {
        setWrongCells((prev) => {
          const n = new Set(prev);
          n.delete(selectedCell);
          return n;
        });
      }

      const { solvedWords: sw, completed, score: sc } = evaluateState(nextEntries, hintsUsed);
      onProgress?.(sw, compiled.allClues.length, sc, completed);

      if (completed) {
        setIsSolved(true);
        soundManager.playStreakMilestone(7);
        fireConfettiBurst('high');
        onComplete?.(sc, hintsUsed, sw);
        return;
      }

      // Advance to next empty cell in active clue (or next cell)
      const idx = activeClue.cells.indexOf(selectedCell);
      if (idx !== -1 && idx + 1 < activeClue.cells.length) {
        setSelectedCell(activeClue.cells[idx + 1]);
      }
    },
    [isSolved, selectedCell, activeClue, entries, wrongCells, hintsUsed, compiled, evaluateState, onProgress, onComplete, triggerHaptic]
  );

  const applyBackspace = useCallback(() => {
    if (isSolved || !selectedCell || !activeClue) return;
    triggerHaptic('light');
    if (entries[selectedCell]) {
      setEntries((prev) => {
        const next = { ...prev };
        delete next[selectedCell];
        return next;
      });
    } else {
      const idx = activeClue.cells.indexOf(selectedCell);
      if (idx > 0) {
        const prevCell = activeClue.cells[idx - 1];
        setSelectedCell(prevCell);
        setEntries((prev) => {
          const next = { ...prev };
          delete next[prevCell];
          return next;
        });
      }
    }
  }, [isSolved, selectedCell, activeClue, entries, triggerHaptic]);

  const handleCellClick = (key: string) => {
    if (!compiled.cells.has(key)) return;
    triggerHaptic('light');
    const meta = compiled.cells.get(key)!;
    if (selectedCell === key) {
      // Toggle direction if both exist
      if (meta.acrossClueKey && meta.downClueKey) {
        setDirection((prev) => (prev === 'across' ? 'down' : 'across'));
      }
    } else {
      setSelectedCell(key);
      // Keep current direction if valid for the clicked cell, otherwise switch
      if (direction === 'across' && !meta.acrossClueKey && meta.downClueKey) {
        setDirection('down');
      } else if (direction === 'down' && !meta.downClueKey && meta.acrossClueKey) {
        setDirection('across');
      }
    }
  };

  const handleSelectClue = (clue: NumberedClue) => {
    triggerHaptic('light');
    setDirection(clue.dir);
    const firstEmpty = clue.cells.find((ck) => !entries[ck]);
    setSelectedCell(firstEmpty || clue.cells[0]);
  };

  const handleStepClue = (delta: number) => {
    if (compiled.allClues.length === 0) return;
    const idx = activeClue ? compiled.allClues.findIndex((c) => c.key === activeClue.key) : 0;
    const nextIdx = (idx + delta + compiled.allClues.length) % compiled.allClues.length;
    handleSelectClue(compiled.allClues[nextIdx]);
  };

  const handleRevealHint = () => {
    if (isSolved || !activeClue) return;
    const targetKey =
      activeClue.cells.find((ck) => {
        const m = compiled.cells.get(ck);
        return m && (entries[ck] || '').toUpperCase() !== m.solution;
      }) || selectedCell;

    const meta = compiled.cells.get(targetKey);
    if (!meta) return;

    triggerHaptic('medium');
    const nextEntries = { ...entries, [targetKey]: meta.solution };
    const nextHints = hintsUsed + 1;
    setEntries(nextEntries);
    setHintsUsed(nextHints);
    setHintedCells((prev) => {
      const n = new Set(prev);
      n.add(targetKey);
      return n;
    });
    setWrongCells((prev) => {
      const n = new Set(prev);
      n.delete(targetKey);
      return n;
    });
    setSelectedCell(targetKey);

    const { solvedWords: sw, completed, score: sc } = evaluateState(nextEntries, nextHints);
    onProgress?.(sw, compiled.allClues.length, sc, completed);

    if (completed) {
      setIsSolved(true);
      soundManager.playStreakMilestone(7);
      fireConfettiBurst('high');
      onComplete?.(sc, nextHints, sw);
    }
  };

  const handleCheckBoard = () => {
    if (isSolved) return;
    const wrong = new Set<string>();
    let filledCount = 0;
    compiled.cells.forEach((meta, key) => {
      const val = (entries[key] || '').toUpperCase();
      if (val) {
        filledCount++;
        if (val !== meta.solution) wrong.add(key);
      }
    });
    setWrongCells(wrong);
    if (filledCount > 0 && wrong.size === 0) {
      soundManager.playCorrect();
      triggerHaptic('light');
    } else if (wrong.size > 0) {
      soundManager.playWrong();
      triggerHaptic('heavy');
    }
  };

  const handleClearBoard = () => {
    if (isSolved) return;
    triggerHaptic('medium');
    setEntries({});
    setWrongCells(new Set());
  };

  // Desktop physical keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isSolved) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        applyLetter(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        applyBackspace();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        handleStepClue(e.shiftKey ? -1 : 1);
      } else if (e.key.startsWith('Arrow') && selectedCell) {
        e.preventDefault();
        const [r, c] = selectedCell.split(',').map(Number);
        const dr = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
        const dc = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        const nextKey = cellKey(r + dr, c + dc);
        if (compiled.cells.has(nextKey)) {
          setSelectedCell(nextKey);
          setDirection(dc !== 0 ? 'across' : 'down');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSolved, applyLetter, applyBackspace, selectedCell, compiled]);

  const progressPct = compiled.allClues.length
    ? Math.round((solvedWords / compiled.allClues.length) * 100)
    : 0;

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* Compact Stats Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)] whitespace-nowrap">
            {solvedWords}/{compiled.allClues.length} words
          </span>
          <span className="text-xs font-bold text-[var(--on-container-variant)] truncate">
            {puzzle.scripture}
          </span>
        </div>
        <span className="text-xs font-black font-mono text-[var(--accent-secondary-ink)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 rounded-full border border-[var(--accent-secondary)]/25 whitespace-nowrap">
          {score} pts
        </span>
      </div>

      {/* Progress Track */}
      <div className="w-full h-1.5 rounded-full bg-[var(--surface-container)] overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--primary-action)] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Crossword Grid */}
      <div className="w-full flex justify-center">
        <div
          className="grid gap-[3px] p-2 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-tint)] shadow-sm w-full max-w-[440px]"
          style={{
            gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: puzzle.rows * puzzle.cols }).map((_, idx) => {
            const r = Math.floor(idx / puzzle.cols);
            const c = idx % puzzle.cols;
            const key = cellKey(r, c);
            const meta = compiled.cells.get(key);

            if (!meta) {
              return (
                <div
                  key={key}
                  className="aspect-square rounded-[5px] bg-[var(--bg-tint)]/45"
                  aria-hidden="true"
                />
              );
            }

            const isSelected = selectedCell === key;
            const isInActiveWord = activeCellSet.has(key);
            const isCellSolved = solvedCellSet.has(key);
            const isHinted = hintedCells.has(key);
            const isWrong = wrongCells.has(key);
            const val = entries[key] || '';

            let cellClass =
              'relative aspect-square rounded-[6px] flex items-center justify-center font-black text-sm sm:text-base transition-all cursor-pointer select-none border ';
            if (isSelected) {
              cellClass +=
                'bg-[var(--primary-action)] text-[var(--primary-action-text)] border-[var(--primary-action)] shadow-sm scale-[1.04] z-10';
            } else if (isWrong) {
              cellClass +=
                'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500';
            } else if (isCellSolved) {
              cellClass +=
                'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/40';
            } else if (isInActiveWord) {
              cellClass +=
                'bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)] border-[var(--primary-action)]/40';
            } else {
              cellClass +=
                'bg-[var(--surface-card)] text-[var(--on-container)] border-[var(--border-tint)] hover:border-[var(--primary-action)]/50';
            }

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCellClick(key)}
                className={cellClass}
                aria-label={`Row ${r + 1}, Column ${c + 1}${meta.number ? `, Clue ${meta.number}` : ''}`}
              >
                {meta.number && (
                  <span
                    className={`absolute top-[1px] left-[3px] text-[8px] sm:text-[9px] font-bold leading-none ${
                      isSelected ? 'text-[var(--primary-action-text)]/85' : 'text-[var(--on-container-variant)]'
                    }`}
                  >
                    {meta.number}
                  </span>
                )}
                <span className={isHinted && !isSelected ? 'text-[var(--accent-secondary-ink)]' : ''}>
                  {val}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Clue Bar */}
      {activeClue && (
        <div className="flex items-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-tint)] shadow-xs">
          <button
            type="button"
            onClick={() => handleStepClue(-1)}
            className="w-9 h-9 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] flex items-center justify-center shrink-0 cursor-pointer text-[var(--on-container)]"
            aria-label="Previous clue"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary-ink)] whitespace-nowrap">
                {activeClue.number} {activeClue.dir}
              </span>
              <span className="text-[10px] font-semibold text-[var(--on-container-variant)]">
                {activeClue.word.length} letters
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[var(--on-container)] leading-snug">
              {activeClue.clue}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleStepClue(1)}
            className="w-9 h-9 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] flex items-center justify-center shrink-0 cursor-pointer text-[var(--on-container)]"
            aria-label="Next clue"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Action Buttons Row */}
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleRevealHint}
          disabled={isSolved}
          className="h-9 px-3.5 rounded-full bg-[var(--surface-card)] hover:bg-[var(--surface-container)] border border-[var(--border-tint)] text-xs font-bold text-[var(--on-container)] flex items-center gap-1.5 cursor-pointer disabled:opacity-45 whitespace-nowrap"
        >
          <Lightbulb size={14} className="text-[var(--accent-secondary)]" />
          <span>Hint (−25)</span>
        </button>
        <button
          type="button"
          onClick={handleCheckBoard}
          disabled={isSolved}
          className="h-9 px-3.5 rounded-full bg-[var(--surface-card)] hover:bg-[var(--surface-container)] border border-[var(--border-tint)] text-xs font-bold text-[var(--on-container)] flex items-center gap-1.5 cursor-pointer disabled:opacity-45 whitespace-nowrap"
        >
          <Check size={14} className="text-[var(--primary-action)]" />
          <span>Check</span>
        </button>
        <button
          type="button"
          onClick={handleClearBoard}
          disabled={isSolved}
          className="h-9 px-3.5 rounded-full bg-[var(--surface-card)] hover:bg-[var(--surface-container)] border border-[var(--border-tint)] text-xs font-bold text-[var(--on-container-variant)] flex items-center gap-1.5 cursor-pointer disabled:opacity-45 whitespace-nowrap"
        >
          <RotateCcw size={13} />
          <span>Clear</span>
        </button>
      </div>

      {/* Built-in Touch Keyboard */}
      <div className="flex flex-col gap-1.5 pt-0.5 select-none">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
            {row.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => applyLetter(letter)}
                disabled={isSolved}
                className="h-10 sm:h-11 min-w-[28px] flex-1 max-w-[40px] rounded-xl bg-[var(--surface-card)] hover:bg-[var(--surface-container-high)] active:scale-95 text-[var(--on-container)] font-extrabold text-sm border border-[var(--border-tint)] shadow-xs cursor-pointer transition-all disabled:opacity-45"
              >
                {letter}
              </button>
            ))}
            {rIdx === 2 && (
              <button
                type="button"
                onClick={applyBackspace}
                disabled={isSolved}
                className="h-10 sm:h-11 px-3 rounded-xl bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] active:scale-95 text-[var(--on-container)] font-bold border border-[var(--border-tint)] cursor-pointer flex items-center justify-center disabled:opacity-45"
                aria-label="Backspace"
              >
                <Delete size={16} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Across & Down Clue Lists */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {[
          { label: 'Across', clues: compiled.acrossClues },
          { label: 'Down', clues: compiled.downClues },
        ].map((group) => (
          <div
            key={group.label}
            className="p-3 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-tint)] flex flex-col gap-1.5"
          >
            <h4 className="text-[11px] font-black uppercase tracking-wider text-[var(--primary-action)] px-1 mb-0.5">
              {group.label}
            </h4>
            {group.clues.map((clue) => {
              const isActive = activeClue?.key === clue.key;
              const isDone = solvedWordKeys.has(clue.key);
              return (
                <button
                  key={clue.key}
                  type="button"
                  onClick={() => handleSelectClue(clue)}
                  className={`text-left px-2.5 py-2 rounded-xl text-xs leading-snug transition-all cursor-pointer flex items-start gap-2 ${
                    isActive
                      ? 'bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)] font-bold'
                      : isDone
                        ? 'text-[var(--on-container-variant)] line-through opacity-75 hover:bg-[var(--surface-container)]'
                        : 'text-[var(--on-container)] hover:bg-[var(--surface-container)]'
                  }`}
                >
                  <span className="font-mono font-black text-[11px] shrink-0 w-4">
                    {clue.number}.
                  </span>
                  <span>{clue.clue}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
