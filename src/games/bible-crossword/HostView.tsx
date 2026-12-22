import React from 'react';
import { Card } from '../../components/ui/Card';
import { GameViewProps } from '../../engine/types';
import { BibleCrosswordState } from './types';

export const BibleCrosswordHostView: React.FC<GameViewProps<BibleCrosswordState>> = ({
  state,
  players,
  dispatchIntent,
}) => {
  const puzzle = state.puzzles[state.currentPuzzleIndex] || state.puzzles[0];
  const sorted = [...players].sort(
    (a, b) => (state.scores[b.id] || 0) - (state.scores[a.id] || 0)
  );

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-5 py-4">
      <Card variant="hero" padding="lg" className="text-center flex flex-col gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary-action)]">
          Live Crossword Race • {puzzle.difficulty}
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[var(--on-container)]">
          {puzzle.title}
        </h2>
        <p className="text-sm text-[var(--on-container-variant)]">{puzzle.subtitle}</p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {state.puzzles.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => dispatchIntent('SELECT_PUZZLE', { index: idx })}
              className={`h-8 px-3 rounded-full text-xs font-bold border cursor-pointer ${
                idx === state.currentPuzzleIndex
                  ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] border-[var(--primary-action)]'
                  : 'bg-[var(--surface-card)] text-[var(--on-container)] border-[var(--border-tint)]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sorted.map((p) => {
          const solved = state.playerProgress[p.id] || 0;
          const total = puzzle.entries.length;
          const pct = total ? Math.round((solved / total) * 100) : 0;
          return (
            <Card key={p.id} variant="elevated" padding="md" className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[var(--on-container)]">{p.name}</span>
                <span className="font-mono font-black text-xs text-[var(--accent-secondary-ink)]">
                  {state.scores[p.id] || 0} pts
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--surface-container)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--primary-action)] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-[11px] font-semibold text-[var(--on-container-variant)]">
                {state.playerSolved[p.id] ? 'Puzzle complete!' : `${solved} / ${total} words solved`}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
