import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'success' | 'final' | 'amber' | 'warning' | 'tonal' | 'outlined' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'icon';
  pill?: boolean;
  shapeMorph?: boolean;
  lip?: boolean | 'green' | 'blue' | 'red' | 'yellow';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  haptic?: 'light' | 'medium' | 'heavy' | 'selection';
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      pill = true,
      shapeMorph = false,
      lip = true, // Default to 3D tactile bevel button style
      leftIcon,
      rightIcon,
      haptic = 'light',
      className = '',
      children,
      disabled,
      onClick,
      ...motionProps
    },
    ref
  ) => {
    const { reducedMotion, triggerHaptic } = useTheme();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      triggerHaptic(haptic);
      if (onClick) onClick(e);
    };

    // Base sizing with comfortable touch heights & consistent typography
    const sizeClasses = {
      sm: 'h-10 px-4 text-xs font-bold tracking-tight gap-1.5 whitespace-nowrap',
      md: 'h-11 px-5 text-sm font-bold tracking-tight gap-2 whitespace-nowrap',
      lg: 'h-12 px-7 text-sm sm:text-base font-extrabold tracking-tight gap-2.5 whitespace-nowrap',
      hero: 'h-14 px-8 text-base font-extrabold tracking-tight gap-2.5 whitespace-nowrap',
      icon: 'w-11 h-11 p-0 flex items-center justify-center',
    }[size];

    const isFinalOrSuccess = variant === 'success' || variant === 'final';
    const isAmberOrWarning = variant === 'amber' || variant === 'warning';

    let variantClasses = '';
    if (isFinalOrSuccess) {
      variantClasses =
        'bg-[var(--ft-success)] hover:brightness-105 text-white dark:text-[#0A2E14] shadow-sm active:scale-[0.98]';
    } else if (variant === 'primary') {
      variantClasses =
        'bg-[var(--primary-action)] hover:bg-[var(--primary-action-hover)] text-[var(--primary-action-text)] shadow-sm active:scale-[0.98]';
    } else if (isAmberOrWarning) {
      variantClasses =
        'bg-[#C88A1E] hover:bg-[#B27816] dark:bg-[#E4B45A] dark:hover:bg-[#EDC474] text-white dark:text-[#1B2A21] shadow-sm active:scale-[0.98]';
    } else if (variant === 'danger') {
      variantClasses =
        'bg-[var(--ft-error)] hover:brightness-105 text-[var(--ft-on-error)] shadow-sm active:scale-[0.98]';
    } else if (variant === 'tonal') {
      variantClasses =
        'bg-[var(--surface-container-high)] text-[var(--on-container)] hover:bg-[var(--surface-container-highest)] border border-[var(--border-tint)] shadow-xs active:scale-[0.98]';
    } else if (variant === 'outlined') {
      variantClasses =
        'border-[1.5px] border-[var(--border-tint)] text-[var(--on-container)] bg-transparent hover:bg-[var(--surface-container)] active:scale-[0.98]';
    } else if (variant === 'ghost') {
      variantClasses =
        'text-[var(--on-container-variant)] hover:text-[var(--on-container)] bg-transparent hover:bg-[var(--surface-container)] active:scale-[0.98]';
    }

    const borderRadius = pill ? '9999px' : '16px';

    return (
      <motion.button
        ref={ref}
        disabled={disabled}
        onClick={handleClick}
        style={{ borderRadius }}
        whileTap={
          reducedMotion || disabled
            ? undefined
            : {
                scale: 0.98,
                transition: { duration: 0.08, ease: 'easeOut' },
              }
        }
        className={`inline-flex items-center justify-center select-none cursor-pointer transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-action)]/40 disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none ${sizeClasses} ${variantClasses} ${className}`}
        {...motionProps}
      >
        {leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>}
        {children && <span className="inline-flex items-center justify-center gap-1.5">{children}</span>}
        {rightIcon && <span className="inline-flex shrink-0 items-center">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
