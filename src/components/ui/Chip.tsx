import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';

export interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'tonal' | 'filter' | 'badge';
  size?: 'sm' | 'md';
  children: React.ReactNode;
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  selected = false,
  onClick,
  leftIcon,
  rightIcon,
  variant: _variant = 'tonal',
  size = 'md',
  children,
  className = '',
}) => {
  const { reducedMotion, triggerHaptic } = useTheme();

  const handleClick = () => {
    if (onClick) {
      triggerHaptic('selection');
      onClick();
    }
  };

  const sizeClasses = {
    sm: 'h-9 px-2.5 sm:px-3.5 text-xs gap-1 sm:gap-1.5 whitespace-nowrap',
    md: 'h-11 px-4 text-sm gap-2 whitespace-nowrap',
  }[size];

  const styleClasses = selected
    ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] font-bold shadow-xs'
    : 'bg-[var(--surface-card)] text-[var(--on-container-variant)] hover:text-[var(--on-container)] hover:bg-[var(--surface-container)] border border-[var(--border-tint)] font-semibold';

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      className={`inline-flex items-center justify-center rounded-full transition-colors cursor-pointer select-none shrink-0 outline-none ${sizeClasses} ${styleClasses} ${className}`}
    >
      {leftIcon && <span className="inline-flex items-center shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex items-center shrink-0">{rightIcon}</span>}
    </motion.button>
  );
};
