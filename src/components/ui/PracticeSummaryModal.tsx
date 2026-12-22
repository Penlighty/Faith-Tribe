import React, { useEffect, useRef } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Icon } from '../../design/icons';
import { soundManager } from '../../engine/services/audio';
import { fireConfettiBurst } from './StreakCelebration';
import { recordSoloPracticeScore } from '../../theme/gamifiedTokens';

export interface PracticeSummaryModalProps {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
  icon?: string;
  score: number;
  bestStreak: number;
  onRestart: () => void;
  onExit: () => void;
  onClose?: () => void;
}

export const PracticeSummaryModal: React.FC<PracticeSummaryModalProps> = ({
  isOpen,
  title = 'Practice Complete',
  subtitle = "You tested your discernment on God's Word!",
  icon = '📜',
  score,
  bestStreak,
  onRestart,
  onExit,
  onClose,
}) => {
  const hasAwardedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isOpen) {
      hasAwardedRef.current = false;
      return;
    }
    soundManager.playStreakMilestone(5);
    if (score > 0 && !hasAwardedRef.current) {
      hasAwardedRef.current = true;
      fireConfettiBurst('light');
      recordSoloPracticeScore('practice', score);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, score, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn select-none">
      <Card variant="elevated" padding="lg" className="max-w-sm w-full text-center shadow-2xl rounded-2xl border border-[var(--border-tint)] bg-[var(--surface-card)] animate-scaleUp relative">
        {/* Optional close / dismiss button to resume if tapped accidentally */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] text-[var(--on-container-variant)] hover:text-[var(--on-container)] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Resume playing"
            title="Resume playing"
          >
            <Icon name="close" size={16} />
          </button>
        )}

        {/* Top Emoji / Icon */}
        <div className="text-5xl mb-2">{icon}</div>

        {/* Title */}
        <h3 className="text-2xl sm:text-3xl font-black text-[var(--on-container)] mb-1 tracking-tight">
          {title}
        </h3>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[var(--on-container-variant)] mb-5 max-w-xs mx-auto leading-relaxed">
          {subtitle}
        </p>

        {/* Stat Box (Final Score & Best Streak) */}
        <div className="bg-[var(--surface-container)] rounded-2xl p-4 mb-6 flex justify-around items-center border border-[var(--border-tint)]">
          <div className="flex-1 text-center">
            <div className="text-xs text-[var(--on-container-variant)] font-semibold mb-0.5">Final Score</div>
            <div className="text-2xl sm:text-3xl font-black text-[var(--primary-action)] font-mono">
              {score}
            </div>
          </div>
          <div className="w-px h-10 bg-[var(--border-tint)]" />
          <div className="flex-1 text-center">
            <div className="text-xs text-[var(--on-container-variant)] font-semibold mb-0.5">Best Streak</div>
            <div className="text-2xl sm:text-3xl font-black text-[var(--accent-secondary)] font-mono">
              {bestStreak}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          <Button
            variant="primary"
            size="lg"
            pill
            className="w-full"
            onClick={onRestart}
          >
            Play Again
          </Button>
          <Button
            variant="tonal"
            size="md"
            pill
            className="w-full"
            onClick={onExit}
          >
            Exit Practice
          </Button>
        </div>
      </Card>
    </div>
  );
};
