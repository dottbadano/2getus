import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KeyRound } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface ThresholdGateProps {
  onEnterPortal: () => void;
  onOpenDirectLogin: () => void;
}

export function ThresholdGate({ onEnterPortal, onOpenDirectLogin }: ThresholdGateProps) {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleUnlock = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    window.setTimeout(() => {
      onEnterPortal();
    }, 1050);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#09090B] text-white select-none">
      {/* Barra superiore minima: accesso diretto con credenziali */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-500 uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
          <span>2getus.com</span>
        </div>

        <button
          type="button"
          onClick={onOpenDirectLogin}
          className="inline-flex items-center gap-2 rounded-[4px] border border-zinc-700 bg-zinc-950/90 px-4 py-2 text-xs font-bold tracking-wide text-white transition-all hover:border-white hover:bg-white hover:text-[#09090B]"
        >
          <KeyRound className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>Entra con credenziali</span>
        </button>
      </header>

      {/* Centro scenico: Logo 2getus + Payoff + Serratura a Punto Interrogativo */}
      <main className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <motion.div
          animate={
            isUnlocking
              ? { opacity: 0, y: -24, scale: 0.96 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <h1
            className="font-display font-extrabold tracking-tight"
            style={{ fontSize: 'clamp(3.25rem, 8vw, 5.75rem)', lineHeight: 0.95 }}
          >
            <BrandMark name="2getus" inverted />
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed font-medium text-white/95 sm:text-xl">
            Dove la clinica incontra chi vive la cura.
            <br />
            <span className="text-zinc-300">Due mondi, un unico linguaggio.</span>
          </p>
        </motion.div>

        {/* Serratura interattiva formata dalle due bande rossa e bianca a punto interrogativo */}
        <div className="mt-10 flex flex-col items-center sm:mt-12">
          <motion.button
            type="button"
            onClick={handleUnlock}
            aria-label="Entra nel portale 2getus"
            whileHover={!isUnlocking ? { scale: 1.06 } : undefined}
            whileTap={!isUnlocking ? { scale: 0.97 } : undefined}
            animate={
              isUnlocking
                ? {
                    scale: 28,
                    rotate: 12,
                  }
                : {
                    scale: [1, 1.025, 1],
                    rotate: 0,
                  }
            }
            transition={
              isUnlocking
                ? { duration: 1.0, ease: [0.65, 0, 0.35, 1] }
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="group relative flex h-44 w-36 cursor-pointer items-center justify-center focus:outline-none sm:h-52 sm:w-40"
          >
            {/* Bagliore soffuso dietro la serratura */}
            <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-b from-[#DC2626]/25 via-white/10 to-transparent blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

            {/* SVG delle due bande rossa e bianca che formano la serratura a punto interrogativo */}
            <svg
              viewBox="0 0 160 220"
              className="h-full w-full overflow-visible drop-shadow-[0_0_24px_rgba(255,255,255,0.12)]"
            >
              {/* Banda Rossa (arco sinistro e ricciolo superiore del punto interrogativo) */}
              <path
                d="M 42 74 C 42 36, 78 22, 102 36 C 118 46, 122 66, 110 82 C 98 98, 76 106, 72 128 L 62 152 L 82 152 L 85 130 C 89 112, 114 102, 128 82 C 144 58, 136 26, 110 14 C 74 -2, 24 22, 24 74 Z"
                fill="#DC2626"
              />

              {/* Banda Bianca (controcanto destro e stelo/buco della serratura) */}
              <path
                d="M 96 48 C 108 56, 108 72, 96 84 C 84 96, 66 108, 64 132 L 56 164 L 104 164 L 94 128 C 96 112, 114 100, 122 86 C 132 68, 124 44, 104 38 C 98 36, 92 44, 96 48 Z"
                fill="#FFFFFF"
              />

              {/* Foro centrale della serratura (cuore luminoso che porta al bianco) */}
              <circle cx="80" cy="84" r="13" fill="#09090B" />
              <path d="M 73 91 L 67 146 L 93 146 L 87 91 Z" fill="#09090B" />

              {/* Punto inferiore della serratura / punto interrogativo (bicolore rosso e bianco) */}
              <path d="M 63 178 H 80 V 198 H 63 Z" fill="#DC2626" />
              <path d="M 80 178 H 97 V 198 H 80 Z" fill="#FFFFFF" />
            </svg>
          </motion.button>

          {/* Scritta ENTRA cliccabile */}
          <motion.button
            type="button"
            onClick={handleUnlock}
            animate={isUnlocking ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-4 cursor-pointer px-6 py-2 font-display text-sm font-extrabold tracking-[0.35em] text-white uppercase transition-colors hover:text-[#DC2626] sm:text-base"
          >
            ENTRA
          </motion.button>
        </div>
      </main>

      {/* Footer minimale */}
      <footer className="relative z-20 flex items-center justify-center px-6 py-5 text-[11px] tracking-widest text-zinc-600 uppercase">
        <span>Clicca sulla serratura per esplorare · Oppure accedi direttamente</span>
      </footer>

      {/* Dissolvenza cinematografica nel bianco quando attraversi la serratura */}
      <AnimatePresence>
        {isUnlocking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.48, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-50 bg-white"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
