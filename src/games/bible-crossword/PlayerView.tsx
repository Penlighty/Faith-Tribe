import React from 'react';
import { GameViewProps } from '../../engine/types';
import { BibleCrosswordState } from './types';
import { CrosswordBoard } from './CrosswordBoard';

export const BibleCrosswordPlayerView: React.FC<GameViewProps<BibleCrosswordState>> = ({
  state,
  dispatchIntent,
}) => {
  const puzzle = state.puzzles[state.currentPuzzleIndex] || state.puzzles[0];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-3 py-2">
      <div className="text-center px-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--primary-action)]">
          {puzzle.difficulty} Crossword
        </span>
        <h2 className="text-xl font-black text-[var(--on-container)]">{puzzle.title}</h2>
      </div>
      <CrosswordBoard
        puzzle={puzzle}
        onProgress={(solvedWords, _totalWords, score, completed) => {
          dispatchIntent('UPDATE_PROGRESS', { solvedWords, score, completed });
        }}
      />
    </div>
  );
};
