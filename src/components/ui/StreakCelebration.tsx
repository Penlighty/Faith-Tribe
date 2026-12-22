import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { StreakMilestone } from '../../engine/services/streakRewards';
import { Button } from './Button';
import { Icon } from '../../design/icons';

/**
 * Trigger confetti blast using canvas-confetti
 */
export function fireConfettiBurst(intensity: 'light' | 'medium' | 'high' = 'medium') {
  try {
    if (typeof window === 'undefined') return;

    if (intensity === 'light') {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.7 },
        colors: ['#2F5D3A', '#86D696', '#D9A436', '#CFEFD2'],
      });
    } else if (intensity === 'medium') {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2F5D3A', '#D9A436', '#86D696', '#F9D6DB', '#FCE3C8'],
      });
    } else {
      // High intensity (Elijah Level / Milestones)
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#2F5D3A', '#D9A436', '#86D696', '#EDE58C', '#F9D6DB', '#CFEFD2'],
      });
      // Second staggered wave
      setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#2F5D3A', '#D9A436', '#86D696', '#EDE58C'],
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#2F5D3A', '#D9A436', '#86D696', '#EDE58C'],
        });
      }, 200);
    }
  } catch {
    // Non-critical if canvas is blocked
  }
}

// -------------------------------------------------------------
// 1. Toast / Floating Banner for immediate answer feedback
// -------------------------------------------------------------
export interface AnswerFeedbackProps {
  isCorrect: boolean;
  message: string;
  pointsEarned?: number;
  streakCount?: number;
  streak?: number;
  onDismiss?: () => void;
}

export const AnswerFeedbackBanner: React.FC<AnswerFeedbackProps> = ({
  isCorrect,
  message,
  pointsEarned,
  streakCount,
  streak,
  onDismiss,
}) => {
  const count = streakCount ?? streak ?? 0;
  return (
    <div
      className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-full shadow-expressive-lg backdrop-blur-md border ${
        isCorrect
          ? 'bg-[#2F5D3A]/95 text-white border-[#86D696]/40'
          : 'bg-[#B3261E]/95 text-white border-[#F2B8B5]/40'
      }`}
    >
      <span className="flex items-center justify-center">
        {isCorrect ? (
          count >= 7 ? (
            <div className="flex items-center gap-0.5 text-[#F2CD7E]">
              <Icon name="bolt" size={20} />
              <Icon name="flame" size={20} />
            </div>
          ) : count >= 3 ? (
            <Icon name="flame" size={20} className="text-[#F2CD7E]" />
          ) : (
            <Icon name="star" size={20} className="text-[#EDE58C]" />
          )
        ) : (
          <Icon name="heart" size={20} className="text-white/75" />
        )}
      </span>
      <div className="flex flex-col text-left">
        <span className="text-sm font-extrabold tracking-tight leading-tight">{message}</span>
        {isCorrect && pointsEarned !== undefined && pointsEarned > 0 && (
          <span className="text-xs font-semibold text-[#CFEFD2] font-mono">
            +{pointsEarned} Points {count >= 2 ? `• ${count} in a row!` : ''}
          </span>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="ml-2 text-white/70 hover:text-white transition-colors cursor-pointer"
          aria-label="Dismiss feedback"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
};

// -------------------------------------------------------------
// 2. Tactile Gamified Streak Celebration Modal
// -------------------------------------------------------------
export interface StreakMilestoneModalProps {
  milestone: StreakMilestone;
  onDismiss?: () => void;
  onClose?: () => void;
}

export const StreakMilestoneModal: React.FC<StreakMilestoneModalProps> = ({
  milestone,
  onDismiss,
  onClose,
}) => {
  const handleDismiss = onDismiss || onClose;

  useEffect(() => {
    fireConfettiBurst('high');
  }, [milestone]);

  // Keyboard dismissal on Escape, Enter, or Space
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleDismiss?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDismiss]);

  const isHighMilestone = milestone.count >= 7;

  return (
    <div
      onClick={handleDismiss}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4 relative overflow-hidden shadow-2xl bg-[var(--surface-card)] border border-[var(--border-tint)] text-[var(--on-container)] cursor-default animate-scaleUp"
      >
        {/* Subtle warm sanctuary aura */}
        <div
          className="absolute -top-14 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-25"
          style={{ backgroundColor: isHighMilestone ? 'var(--accent-secondary)' : 'var(--primary-action)' }}
        />

        {/* Level Tag Pill */}
        <span className="px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary-ink)] border border-[var(--accent-secondary)]/25 relative z-10">
          {milestone.levelTag}
        </span>

        {/* Animated Icon / Badge */}
        <div className="relative my-2 z-10">
          <div className="w-20 h-20 rounded-2xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center select-none border border-[var(--accent-secondary)]/30 shadow-sm">
            <Icon name={milestone.icon} size={42} />
          </div>
          <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-[var(--primary-action)] text-[var(--primary-action-text)] font-black text-xs font-mono shadow-sm">
            {milestone.count}x
          </div>
        </div>

        {/* Milestone Title */}
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug text-[var(--on-container)] relative z-10">
          {milestone.title}
        </h3>

        {/* Biblical / Uplifting Subtitle */}
        <p className="text-xs sm:text-sm text-[var(--on-container-variant)] leading-relaxed max-w-xs font-medium relative z-10">
          {milestone.subtitle}
        </p>

        {/* Action Button */}
        <div className="w-full mt-2 relative z-10">
          <Button
            variant={isHighMilestone ? 'amber' : 'primary'}
            size="lg"
            pill
            onClick={handleDismiss}
            className="w-full shadow-sm"
          >
            <span className="flex items-center justify-center gap-1.5">
              <span>Keep Going</span>
              <Icon name="flame" size={18} />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
