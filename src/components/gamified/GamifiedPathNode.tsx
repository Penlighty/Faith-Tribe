import React from 'react';
import { Star, Scroll, BookOpen, Trophy } from 'lucide-react';
import { GamifiedChest } from './GamifiedMascot';
import { useTheme } from '../../theme/ThemeContext';

export type PathNodeState = 'complete' | 'current' | 'locked' | 'missed';
export type PathNodeGlyph = 'star' | 'book' | 'scroll' | 'trophy' | 'chest';

export interface PathNodeData {
  id: string;
  title: string;
  subtitle: string;
  glyph: PathNodeGlyph;
  xpReward: number;
  gameId: string;
}

export interface GamifiedPathNodeProps {
  node: PathNodeData;
  state: PathNodeState;
  xOffset?: number; // in pixels
  yOffset?: number; // in pixels
  onClick?: () => void;
  showTooltip?: boolean;
  onStartClick?: () => void;
}

export const GamifiedPathNode: React.FC<GamifiedPathNodeProps> = ({
  node,
  state,
  xOffset = 0,
  yOffset = 0,
  onClick,
  showTooltip = false,
  onStartClick,
}) => {
  const { triggerHaptic } = useTheme();

  const isChest = node.glyph === 'chest';

  const renderIcon = () => {
    switch (node.glyph) {
      case 'star':
        return <Star size={30} fill="currentColor" stroke="none" />;
      case 'scroll':
        return <Scroll size={28} stroke="currentColor" strokeWidth={2.4} />;
      case 'book':
        return <BookOpen size={28} stroke="currentColor" strokeWidth={2.4} />;
      case 'trophy':
        return <Trophy size={28} fill="currentColor" stroke="none" />;
      case 'chest':
        return <GamifiedChest rarity="common" size={44} />;
    }
  };

  const handleClick = () => {
    if (state === 'locked') {
      triggerHaptic('heavy');
      return;
    }
    triggerHaptic('selection');
    if (onClick) onClick();
  };

  const puckClass = {
    current: 'path-node-current',
    complete: 'path-node-complete',
    missed: 'path-node-missed',
    locked: 'path-node-locked',
  }[state];

  return (
    <div
      className="relative flex flex-col items-center select-none shrink-0"
      style={{ transform: `translate(${xOffset}px, ${yOffset}px)` }}
    >
      {/* Floating Tooltip above current node */}
      {state === 'current' && showTooltip && (
        <div className="absolute -top-24 z-20 flex flex-col items-center">
          <div className="bg-[var(--surface-card)] border border-[var(--border-tint)] rounded-2xl p-3 shadow-expressive flex flex-col items-center gap-1.5 min-w-[170px] text-center">
            <span className="text-xs font-extrabold text-[var(--on-container)]">
              {node.title}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerHaptic('medium');
                if (onStartClick) onStartClick();
              }}
              className="px-4 py-1.5 rounded-full bg-[var(--primary-action)] text-[var(--primary-action-text)] text-xs font-bold tracking-tight hover:bg-[var(--primary-action-hover)] shadow-xs active:scale-95 cursor-pointer"
            >
              Start +{node.xpReward} XP
            </button>
          </div>
          {/* Tooltip triangle tail pointing down */}
          <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-[var(--surface-card)] -mt-0.5" />
        </div>
      )}

      {/* Pulsing Outer Halo for Current Node */}
      {state === 'current' && (
        <div className="absolute -inset-2.5 rounded-3xl bg-[var(--primary-action)]/25 node-halo pointer-events-none" />
      )}

      {/* 72dp Coin / Puck Node */}
      <div
        onClick={handleClick}
        className={`path-node-puck ${puckClass}`}
        role="button"
        tabIndex={0}
      >
        {renderIcon()}
      </div>
    </div>
  );
};
