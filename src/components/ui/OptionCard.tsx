import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@design/icons';

export interface OptionCardProps {
  label: string;
  sublabel?: string;
  index?: number;
  isSelected?: boolean;
  isCorrect?: boolean | null; // null/undefined = not revealed yet
  isRevealed?: boolean;
  disabled?: boolean;
  onClick: () => void;
  shortcutKey?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const OptionCard: React.FC<OptionCardProps> = ({
  label,
  sublabel,
  index,
  isSelected = false,
  isCorrect = null,
  isRevealed = false,
  disabled = false,
  onClick,
  shortcutKey,
  className = '',
  align = 'left',
}) => {
  // Determine color and tactile border state using Faith Tribe semantic tokens
  let stateClasses =
    'bg-[var(--surface-card)] text-[var(--on-container)] border-[var(--border-tint)] hover:border-[var(--primary-action)]/45 hover:bg-[var(--surface-container)]/50';

  if (isRevealed) {
    if (isCorrect === true) {
      stateClasses =
        '!bg-[var(--ft-success)] !text-white dark:!text-[#0A2E14] !border-[var(--ft-success)] shadow-md';
    } else if (isSelected && isCorrect === false) {
      stateClasses =
        '!bg-[var(--ft-error)] !text-[var(--ft-on-error)] !border-[var(--ft-error)] shadow-md';
    } else if (!isSelected) {
      stateClasses =
        'bg-[var(--surface-container)] text-[var(--on-container-variant)] border-[var(--border-tint)] opacity-45';
    }
  } else if (isSelected) {
    stateClasses =
      'bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)] border-[var(--primary-action)] ring-2 ring-[var(--primary-action)]/25';
  }

  const defaultKey = shortcutKey || (index !== undefined ? String(index + 1) : undefined);

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={!disabled && !isRevealed ? { y: -1 } : {}}
      whileTap={!disabled && !isRevealed ? { scale: 0.99 } : {}}
      transition={{ duration: 0.12 }}
      className={`group relative w-full py-4 px-5 sm:px-6 rounded-2xl border-[1.5px] font-bold text-sm sm:text-base tracking-tight transition-colors select-none flex items-center justify-between shadow-xs ${stateClasses} ${
        disabled ? 'cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
    >
      <div className={`flex flex-col ${align === 'center' ? 'items-center mx-auto' : 'items-start'} leading-snug`}>
        <span className="truncate max-w-full">{label}</span>
        {sublabel && (
          <span className="text-[11px] font-normal opacity-75 mt-0.5">
            {sublabel}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-2">
        {/* Reveal Status Icons */}
        {isRevealed && isCorrect === true && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-6 h-6 rounded-full bg-white/90 text-[#1E7B3A] flex items-center justify-center shadow-xs"
          >
            <Icon name="check" size={16} />
          </motion.div>
        )}

        {isRevealed && isSelected && isCorrect === false && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-6 h-6 rounded-full bg-white/90 text-[#B3261E] flex items-center justify-center shadow-xs"
          >
            <Icon name="close" size={16} />
          </motion.div>
        )}

        {/* Selected indicator when answering */}
        {!isRevealed && isSelected && (
          <div className="w-5 h-5 rounded-full bg-[var(--primary-action)] text-[var(--primary-action-text)] flex items-center justify-center text-xs">
            <Icon name="check" size={13} />
          </div>
        )}

        {/* Optional keyboard shortcut hint */}
        {!isRevealed && !isSelected && defaultKey && (
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold opacity-45 border border-current">
            {defaultKey}
          </span>
        )}
      </div>
    </motion.button>
  );
};
