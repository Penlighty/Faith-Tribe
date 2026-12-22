import React from 'react';
import { Check } from 'lucide-react';
import { GamifiedXpBolt } from './GamifiedMascot';
import { Icon } from '../../design/icons';

export interface GamifiedStatCardsProps {
  xpEarned: number;
  accuracyPercent: number;
  timeTakenSec: number;
  className?: string;
}

export const GamifiedStatCards: React.FC<GamifiedStatCardsProps> = ({
  xpEarned,
  accuracyPercent,
  timeTakenSec,
  className = '',
}) => {
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className={`grid grid-cols-3 gap-2.5 sm:gap-4 w-full select-none ${className}`}>
      {/* 1. TOTAL XP */}
      <div className="rounded-2xl p-3 bg-[var(--surface-card)] border border-[var(--border-tint)] shadow-xs flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--on-container-variant)]">
          Total XP
        </span>
        <GamifiedXpBolt size={24} />
        <span className="text-xl sm:text-2xl font-black font-mono text-[var(--accent-secondary)]">
          +{xpEarned}
        </span>
      </div>

      {/* 2. Accuracy */}
      <div className="rounded-2xl p-3 bg-[var(--surface-card)] border border-[var(--border-tint)] shadow-xs flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--on-container-variant)]">
          Accuracy
        </span>
        <Icon name="target" size={20} className="text-[var(--primary-action)]" />
        <span className="text-xl sm:text-2xl font-black font-mono text-[var(--primary-action)]">
          {accuracyPercent}%
        </span>
      </div>

      {/* 3. Time */}
      <div className="rounded-2xl p-3 bg-[var(--surface-card)] border border-[var(--border-tint)] shadow-xs flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--on-container-variant)]">
          Time
        </span>
        <Icon name="timer" size={20} className="text-[var(--on-container)]" />
        <span className="text-xl sm:text-2xl font-black font-mono text-[var(--on-container)]">
          {formatTime(timeTakenSec)}
        </span>
      </div>
    </div>
  );
};

export interface GamifiedWeekStreakProps {
  currentDayIndex?: number; // 0 = Mon ... 6 = Sun
  activeDays?: boolean[]; // 7 elements
  className?: string;
}

export const GamifiedWeekStreak: React.FC<GamifiedWeekStreakProps> = ({
  currentDayIndex = 2,
  activeDays = [true, true, true, false, false, false, false],
  className = '',
}) => {
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  return (
    <div className={`flex items-center justify-between w-full max-w-sm mx-auto px-2 select-none ${className}`}>
      {days.map((day, idx) => {
        const isActive = activeDays[idx] ?? false;
        const isToday = idx === currentDayIndex;

        return (
          <div key={day} className="flex flex-col items-center gap-2">
            <span
              className={`text-xs font-bold uppercase ${
                isActive ? 'text-[var(--primary-action)]' : 'text-[var(--on-container-variant)] opacity-60'
              }`}
            >
              {day}
            </span>
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] shadow-sm'
                  : 'bg-[var(--surface-container-high)] text-transparent'
              } ${isToday ? 'ring-2 ring-offset-2 ring-offset-[var(--bg-tint)] ring-[var(--primary-action)]' : ''}`}
            >
              {isActive && <Check size={17} strokeWidth={3} />}
            </div>
          </div>
        );
      })}
    </div>
  );
};
