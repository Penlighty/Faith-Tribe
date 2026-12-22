import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';

const SPLASH_SESSION_KEY = 'ft_splash_shown';
const SPLASH_DURATION_MS = 1900;

export interface SplashIntroProps {
  onDone?: () => void;
}

export const SplashIntro: React.FC<SplashIntroProps> = ({ onDone }) => {
  const { reducedMotion } = useTheme();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onDone?.();
  };

  useEffect(() => {
    if (!visible) return;
    const timeout = window.setTimeout(
      dismiss,
      reducedMotion ? 700 : SPLASH_DURATION_MS
    );
    return () => window.clearTimeout(timeout);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ft-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          role="button"
          tabIndex={0}
          aria-label="Skip intro"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') dismiss();
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none px-6"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, #356B42 0%, #1F4128 48%, #101F15 100%)',
          }}
        >
          {/* Warm Sanctuary Gold ambient glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              reducedMotion
                ? { opacity: 0.35, scale: 1 }
                : { opacity: [0.18, 0.42, 0.28], scale: [0.85, 1.15, 1] }
            }
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(228,180,90,0.45) 0%, rgba(228,180,90,0.08) 52%, transparent 72%)',
            }}
          />

          {/* Radiating light rings */}
          {!reducedMotion && (
            <>
              <motion.div
                initial={{ opacity: 0.55, scale: 0.7 }}
                animate={{ opacity: 0, scale: 2.3 }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
                className="absolute w-32 h-32 rounded-full border border-[#E4B45A]/45 pointer-events-none"
              />
              <motion.div
                initial={{ opacity: 0.45, scale: 0.7 }}
                animate={{ opacity: 0, scale: 2.1 }}
                transition={{ duration: 1.6, delay: 0.28, ease: 'easeOut' }}
                className="absolute w-32 h-32 rounded-full border border-[#86D696]/40 pointer-events-none"
              />
            </>
          )}

          {/* Centered Emblem */}
          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, duration: 0.65 }}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] shadow-2xl border border-[#E4B45A]/35 bg-[#1B3823]/70 backdrop-blur-sm flex items-center justify-center overflow-hidden"
            >
              <img
                src="/icons/icon-512.png"
                alt="Faith Tribe emblem"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Wordmark & Tagline */}
            <div className="flex flex-col items-center text-center gap-1.5">
              <motion.h1
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl sm:text-5xl font-black tracking-tight text-[#F6F5F0]"
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
              >
                Faith Tribe
              </motion.h1>

              <motion.p
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#E4B45A]"
              >
                Play the Word. Together.
              </motion.p>
            </div>
          </div>

          {/* Subtle golden progress line + tap hint */}
          <div className="absolute bottom-12 sm:bottom-14 left-1/2 -translate-x-1/2 w-40 flex flex-col items-center gap-2.5">
            <div className="w-full h-[3px] rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: (reducedMotion ? 700 : SPLASH_DURATION_MS) / 1000,
                  ease: 'easeInOut',
                }}
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #86D696 0%, #E4B45A 100%)',
                }}
              />
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="text-[11px] font-medium text-[#F6F5F0]/75 tracking-wide"
            >
              Tap anywhere to begin
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
