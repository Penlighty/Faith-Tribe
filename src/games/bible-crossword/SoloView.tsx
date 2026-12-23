import React, { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Icon } from '@design/icons';
import { CrosswordBoard } from './CrosswordBoard';
import { CrosswordPuzzle } from './types';
import { generateDynamicCrossword, getCrosswordPoolSize } from './generator';
import contentData from './content.json';
import { recordSoloPracticeScore } from '../../theme/gamifiedTokens';
import { useTheme } from '../../theme/ThemeContext';

export interface BibleCrosswordSoloViewProps {
  onBack: () => void;
}

const THEMES = (contentData as { puzzles: CrosswordPuzzle[] }).puzzles;

export const BibleCrosswordSoloView: React.FC<BibleCrosswordSoloViewProps> = ({ onBack }) => {
  const { triggerHaptic } = useTheme();
  const [selectedThemeId, setSelectedThemeId] = useState<string>('mixed');
  const [puzzle, setPuzzle] = useState<CrosswordPuzzle>(() => generateDynamicCrossword('mixed', 9));
  const [solvedInfo, setSolvedInfo] = useState<{ score: number; hintsUsed: number } | null>(null);
  const poolSize = getCrosswordPoolSize();

  const handleSelectTheme = (themeId: string) => {
    triggerHaptic('light');
    setSelectedThemeId(themeId);
    setPuzzle(generateDynamicCrossword(themeId, 9));
    setSolvedInfo(null);
  };

  const handleNewGrid = () => {
    triggerHaptic('medium');
    setPuzzle(generateDynamicCrossword(selectedThemeId, 9));
    setSolvedInfo(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4 pb-8">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="h-9 px-3 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] text-[var(--on-container)] text-xs font-bold flex items-center gap-1.5 cursor-pointer border border-[var(--border-tint)]/60 whitespace-nowrap"
        >
          <Icon name="arrow-left" size={16} />
          <span>Back to Games</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleNewGrid}
            className="h-9 px-3 rounded-full bg-[var(--surface-card)] hover:bg-[var(--surface-container)] text-[var(--on-container)] text-xs font-bold flex items-center gap-1.5 cursor-pointer border border-[var(--border-tint)] whitespace-nowrap active:scale-95 transition-all"
          >
            <Shuffle size={13} className="text-[var(--primary-action)]" />
            <span>New Grid</span>
          </button>
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary-ink)] whitespace-nowrap">
            {puzzle.difficulty}
          </span>
        </div>
      </div>

      {/* Puzzle Title & Selector Pills */}
      <div className="flex flex-col gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[var(--on-container)] tracking-tight">
            {puzzle.title}
          </h1>
          <p className="text-xs text-[var(--on-container-variant)]">
            {puzzle.subtitle} <span className="opacity-75">• {poolSize}+ words</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => handleSelectTheme('mixed')}
            className={`h-8 px-3 rounded-full text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
              selectedThemeId === 'mixed'
                ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] border-[var(--primary-action)] shadow-xs'
                : 'bg-[var(--surface-card)] text-[var(--on-container)] border-[var(--border-tint)] hover:bg-[var(--surface-container)]'
            }`}
          >
            <Shuffle size={11} />
            <span>Mixed Scripture</span>
          </button>
          {THEMES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectTheme(p.id)}
              className={`h-8 px-3 rounded-full text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedThemeId === p.id
                  ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] border-[var(--primary-action)] shadow-xs'
                  : 'bg-[var(--surface-card)] text-[var(--on-container)] border-[var(--border-tint)] hover:bg-[var(--surface-container)]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Board */}
      <CrosswordBoard
        key={puzzle.id}
        puzzle={puzzle}
        onComplete={(score, hintsUsed) => {
          recordSoloPracticeScore('bible-crossword', score);
          setSolvedInfo({ score, hintsUsed });
        }}
      />

      {/* Solved Banner */}
      {solvedInfo && (
        <div className="p-4 rounded-2xl bg-[var(--ft-primary-container)] border border-[var(--primary-action)]/30 text-center flex flex-col items-center gap-2.5 shadow-sm animate-fadeIn">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary-action)]">
            Crossword Complete!
          </span>
          <p className="text-lg font-black text-[var(--on-container)]">
            {solvedInfo.score} pts{solvedInfo.hintsUsed > 0 ? ` · ${solvedInfo.hintsUsed} hint${solvedInfo.hintsUsed === 1 ? '' : 's'} used` : ' · No hints!'}
          </p>
          <div className="flex items-center gap-2 w-full max-w-xs">
            <Button
              variant="primary"
              size="md"
              pill
              className="flex-1"
              onClick={handleNewGrid}
            >
              New Random Puzzle →
            </Button>
            <Button variant="tonal" size="md" pill onClick={onBack}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
