import { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

interface TransitionSweepBarProps {
  pulseKey: number;
}

/**
 * Non-blocking crimson accent sweep under the sticky header.
 * Gives an instant premium cue on every view switch or section jump
 * without ever intercepting clicks or blocking scroll.
 */
export function TransitionSweepBar({ pulseKey }: TransitionSweepBarProps) {
  if (pulseKey === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-40 h-[2px] overflow-hidden"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={pulseKey}
          initial={{ x: '-100%', opacity: 0.95 }}
          animate={{ x: '100%', opacity: [0.95, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: PREMIUM_EASE }}
          className="h-full w-full bg-gradient-to-r from-transparent via-[#DC2626] to-white"
        />
      </AnimatePresence>
    </div>
  );
}

interface DissolveProps {
  children: ReactNode;
  className?: string;
}

/**
 * Fast, non-sticking editorial dissolve with subtle vertical lift
 * for top-level views (Portal <-> Area Medico / Area Utente).
 * Always attach a unique React `key` directly on <ViewDissolve key="..." /> inside <AnimatePresence>.
 */
export function ViewDissolve({ children, className = '' }: DissolveProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.996 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.24, ease: PREMIUM_EASE },
      }}
      exit={{
        opacity: 0,
        y: -8,
        scale: 0.996,
        transition: { duration: 0.14, ease: PREMIUM_EASE },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ultra-snappy cross-dissolve for in-page transitions:
 * mode switches, catalog <-> simulator, clinical node progression.
 * Always attach a unique React `key` directly on <PanelDissolve key="..." /> inside <AnimatePresence>.
 */
export function PanelDissolve({ children, className = '' }: DissolveProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.2, ease: PREMIUM_EASE },
      }}
      exit={{
        opacity: 0,
        y: -6,
        transition: { duration: 0.12, ease: PREMIUM_EASE },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
