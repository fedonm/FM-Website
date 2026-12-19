import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  scale: number;
}

interface InteractiveFlaskProps {
  language: 'el' | 'en';
}

interface Reagent {
  name: {
    el: string;
    en: string;
  };
  liquid: string;
  glow: string;
  smoke: string;
}

const REAGENT_COLORS: Reagent[] = [
  {
    name: {
      el: 'Διάλυμα Cu²⁺',
      en: 'Cu²⁺ Solution',
    },
    liquid: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.4)',
    smoke: '#38bdf8',
  },
  {
    name: {
      el: 'Υπερμαγγανικό Κάλιο (KMnO₄)',
      en: 'Potassium Permanganate (KMnO₄)',
    },
    liquid: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.4)',
    smoke: '#c084fc',
  },
  {
    name: {
      el: 'Σύμπλοκο Ni²⁺ / Χλωροφύλλη',
      en: 'Ni²⁺ Complex / Chlorophyll',
    },
    liquid: '#10b981',
    glow: 'rgba(16, 185, 129, 0.4)',
    smoke: '#34d399',
  },
  {
    name: {
      el: 'Διάλυμα Fe³⁺ / Βρώμιο',
      en: 'Fe³⁺ Solution / Bromine',
    },
    liquid: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.4)',
    smoke: '#fbbf24',
  },
];

const BREAK_CLICKS = 20;

const GLASS_SHARDS = [
  { d: 'M 64 24 L 96 24 L 92 48 L 68 42 Z', x: -34, y: 112, rotate: -68 },
  { d: 'M 68 42 L 88 54 L 78 96 L 56 88 Z', x: -46, y: 74, rotate: -105 },
  { d: 'M 88 54 L 92 82 L 114 126 L 84 114 Z', x: 42, y: 58, rotate: 82 },
  { d: 'M 56 88 L 78 96 L 62 152 L 32 146 Z', x: -24, y: 34, rotate: -38 },
  { d: 'M 78 96 L 114 126 L 98 168 L 66 154 Z', x: 28, y: 20, rotate: 46 },
  { d: 'M 32 146 L 66 154 L 60 186 L 26 178 Z', x: -12, y: 10, rotate: -14 },
  { d: 'M 98 168 L 134 156 L 128 186 L 92 186 Z', x: 16, y: 6, rotate: 18 },
];

export const InteractiveFlask: React.FC<InteractiveFlaskProps> = ({ language }) => {
  const { setSpillState } = useApp();
  const [isErupting, setIsErupting] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [isBroken, setIsBroken] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);

  const clickCountRef = useRef(0);
  const colorTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const currentColor = REAGENT_COLORS[colorIndex];

  useEffect(() => {
    return () => {
      if (colorTimerRef.current !== null) window.clearTimeout(colorTimerRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, []);

  const spawnSplashParticles = (count: number, speedMin: number, speedRange: number) => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI / 2) + (Math.random() - 0.5) * 1.9;
      const speed = speedMin + Math.random() * speedRange;
      return {
        id: Date.now() + i,
        x: 0,
        y: 0,
        vx: Math.cos(angle) * speed,
        vy: -Math.sin(angle) * speed,
        size: 5 + Math.random() * 9,
        color: Math.random() > 0.3 ? currentColor.smoke : currentColor.liquid,
        alpha: 0.9,
        scale: 1,
      };
    });
  };

  const handleErupt = () => {
    if (isBroken) return;

    const nextCount = clickCountRef.current + 1;
    clickCountRef.current = nextCount;
    setClickCount(nextCount);

    if (nextCount >= 10) {
      setShakeTick((t) => t + 1);
    }

    // Trigger shatter & page-wide spill on the 20th click
    if (nextCount >= BREAK_CLICKS) {
      if (colorTimerRef.current !== null) window.clearTimeout(colorTimerRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);

      setIsBroken(true);
      setIsErupting(true);
      setParticles(spawnSplashParticles(34, 80, 140));
      setSpillState({
        liquid: currentColor.liquid,
        smoke: currentColor.smoke,
        glow: currentColor.glow,
      });

      settleTimerRef.current = window.setTimeout(() => {
        setIsErupting(false);
        setParticles([]);
      }, 1500);
      return;
    }

    if (isErupting) return;
    setIsErupting(true);

    // Spawn 30 erupting droplets and bubbles bursting upwards out of the flask neck
    setParticles(spawnSplashParticles(30, 70, 110));

    // Switch to the next reagent color after eruption (cycles 0 -> 1 -> 2 -> 3 -> 0)
    colorTimerRef.current = window.setTimeout(() => {
      setColorIndex((prev) => (prev + 1) % REAGENT_COLORS.length);
    }, 800);

    settleTimerRef.current = window.setTimeout(() => {
      setIsErupting(false);
      setParticles([]);
    }, 1800);
  };

  const crackLevel = clickCount >= 15 ? 2 : clickCount >= 10 ? 1 : 0;

  return (
    <div className="relative rounded-none sm:rounded-2xl bg-transparent dark:bg-transparent sm:bg-white/90 sm:dark:bg-[#131f36]/90 border-0 sm:border border-transparent sm:border-stone-200/90 sm:dark:border-slate-800 p-0 sm:p-4 md:p-5 lg:p-7 shadow-none sm:shadow-sm backdrop-blur-none sm:backdrop-blur-xs flex flex-col items-center justify-center text-center overflow-visible sm:overflow-hidden min-h-0 sm:min-h-[250px] md:min-h-[300px] lg:min-h-[360px] group select-none w-full">
      
      {/* Background chemical ambient glow */}
      <div
        className={`absolute w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-44 lg:h-44 rounded-full blur-2xl sm:blur-3xl transition-all duration-700 pointer-events-none ${
          isBroken ? 'opacity-20 dark:opacity-25 scale-125' : 'opacity-35 sm:opacity-40 dark:opacity-45 sm:dark:opacity-50'
        }`}
        style={{ backgroundColor: currentColor.glow }}
      />

      {/* Top Reaction Counter / Prompt Pill */}
      <div className="px-2 py-0.5 sm:px-2.5 sm:py-1 lg:px-3.5 rounded-full bg-stone-100/80 sm:bg-stone-100 dark:bg-slate-800/60 sm:dark:bg-slate-800/80 border border-stone-200/60 sm:border-stone-200/80 dark:border-slate-700/60 sm:dark:border-slate-700/80 text-[9.5px] sm:text-[10px] lg:text-[11px] leading-tight font-mono text-stone-600 dark:text-slate-300 mb-1.5 sm:mb-3 lg:mb-4 max-w-[185px] sm:max-w-none z-10">
        <span>
          {isBroken
            ? language === 'el'
              ? 'Ωχ! Έσπασε! Κάνε ανανέωση για επαναφορά.'
              : 'Oops! It broke! Reload to restore.'
            : language === 'el'
              ? 'Κάνε κλικ για αλλαγή αντιδραστηρίου!'
              : 'Click to change the reagent!'}
        </span>
      </div>

      {/* Main Interactive Flask Stage */}
      <motion.div
        key={isBroken ? 'broken' : 'intact'}
        onClick={handleErupt}
        animate={
          isBroken
            ? { x: [0, -5, 5, -3, 0], rotate: [0, -3, 2, 0] }
            : shakeTick > 0
              ? shakeTick % 2 === 1
                ? { x: crackLevel === 2 ? -3 : -2, rotate: crackLevel === 2 ? -3 : -1 }
                : { x: crackLevel === 2 ? 3 : 2, rotate: crackLevel === 2 ? 3 : 1 }
              : { x: 0, rotate: 0 }
        }
        transition={{ duration: isBroken ? 0.35 : 0.12 }}
        className={`relative w-[78px] h-[94px] sm:w-28 sm:h-32 md:w-36 md:h-44 lg:w-48 lg:h-56 flex items-center justify-center transition-transform z-10 ${
          isBroken ? 'cursor-default' : 'cursor-pointer active:scale-95 hover:scale-105'
        }`}
        title={
          isBroken
            ? language === 'el'
              ? 'Η φιάλη έσπασε'
              : 'The flask is broken'
            : language === 'el'
              ? 'Κάνε κλικ στη φιάλη'
              : 'Click the flask'
        }
        role={isBroken ? undefined : 'button'}
        tabIndex={isBroken ? -1 : 0}
        onKeyDown={(e) => {
          if (!isBroken && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleErupt();
          }
        }}
      >
        {/* SVG Erlenmeyer Flask */}
        <svg
          viewBox="0 0 160 200"
          className="w-full h-full drop-shadow-md overflow-visible"
        >
          <defs>
            {/* Liquid gradient */}
            <linearGradient id="flaskLiquid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={currentColor.smoke} stopOpacity="0.85" />
              <stop offset="100%" stopColor={currentColor.liquid} stopOpacity="0.95" />
            </linearGradient>

            {/* Glass reflection */}
            <linearGradient id="glassReflect" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
            </linearGradient>

            <clipPath id="flaskBodyClip">
              <path d="M 68 36 L 68 82 L 24 165 C 20 174 26 186 38 186 L 122 186 C 134 186 140 174 136 165 L 92 82 L 92 36 Z" />
            </clipPath>
          </defs>

          {/* Intact Flask Body or Broken Shards + Spilled Puddle */}
          {!isBroken ? (
            <>
              {/* Liquid Layer with Boiling Bubbles */}
              <g clipPath="url(#flaskBodyClip)">
                {/* Liquid container rect */}
                <motion.path
                  animate={{
                    d: isErupting
                      ? 'M 18 100 Q 80 75 142 100 L 142 190 L 18 190 Z'
                      : 'M 18 118 Q 80 112 142 118 L 142 190 L 18 190 Z',
                  }}
                  transition={{ duration: 0.3, repeat: isErupting ? 5 : 0, repeatType: 'reverse' }}
                  fill="url(#flaskLiquid)"
                />

                {/* Interior bubbles floating up */}
                <motion.circle
                  cx="54"
                  cy="160"
                  r="4"
                  fill="#ffffff"
                  opacity="0.6"
                  animate={{ y: [-5, -45, -5], opacity: [0.3, 0.8, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="102"
                  cy="168"
                  r="3"
                  fill="#ffffff"
                  opacity="0.6"
                  animate={{ y: [-2, -50, -2], opacity: [0.2, 0.7, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                />
                <motion.circle
                  cx="78"
                  cy="150"
                  r="5"
                  fill="#ffffff"
                  opacity="0.5"
                  animate={{ y: [0, -40, 0], opacity: [0.3, 0.9, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {/* Violent boiling bubbles when erupting */}
                {isErupting && (
                  <>
                    <motion.circle
                      cx="70"
                      cy="130"
                      r="7"
                      fill="#ffffff"
                      animate={{ y: [-10, -80], scale: [1, 1.4], opacity: [0.8, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                    <motion.circle
                      cx="90"
                      cy="125"
                      r="6"
                      fill="#ffffff"
                      animate={{ y: [-5, -75], scale: [1, 1.5], opacity: [0.8, 0] }}
                      transition={{ duration: 0.45, repeat: Infinity, delay: 0.1 }}
                    />
                  </>
                )}

                {/* Measurement Graduations / Lines */}
                <line x1="88" y1="130" x2="104" y2="130" stroke="currentColor" strokeWidth="1.5" className="text-stone-300 dark:text-slate-600 opacity-60" />
                <line x1="94" y1="145" x2="114" y2="145" stroke="currentColor" strokeWidth="1.5" className="text-stone-300 dark:text-slate-600 opacity-60" />
                <line x1="88" y1="160" x2="124" y2="160" stroke="currentColor" strokeWidth="1.5" className="text-stone-300 dark:text-slate-600 opacity-60" />
              </g>

              {/* Outer Flask Outline */}
              <path
                d="M 64 24 L 96 24 L 96 32 C 96 34 94 36 92 36 L 92 82 L 136 165 C 141 174 135 186 123 186 L 37 186 C 25 186 19 174 24 165 L 68 82 L 68 36 C 66 36 64 34 64 32 Z"
                fill="url(#glassReflect)"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                className="text-stone-400 dark:text-slate-500"
              />

              {/* Hairline fracture hints after spamming 10+ and 15+ clicks */}
              {crackLevel >= 1 && (
                <path
                  d="M 92 92 L 82 108 L 88 122"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-stone-600 dark:text-slate-200 opacity-75"
                />
              )}
              {crackLevel >= 2 && (
                <path
                  d="M 82 108 L 62 120 L 54 138 M 88 122 L 106 136 L 116 156 M 62 120 L 70 148 M 74 62 L 84 74 L 78 86"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-stone-700 dark:text-slate-100 opacity-85"
                />
              )}

              {/* Flask Lip / Rim */}
              <rect
                x="60"
                y="20"
                width="40"
                height="8"
                rx="3"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-stone-300 dark:text-slate-600"
              />

              {/* Curved Specular Reflection on the glass */}
              <path
                d="M 36 168 L 74 96 L 74 46"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.45"
                fill="none"
              />
            </>
          ) : (
            <g>
              {/* Spilled liquid puddle pooling at the base */}
              <motion.ellipse
                cx="80"
                cy="182"
                rx="70"
                ry="12"
                fill={currentColor.liquid}
                initial={{ scaleX: 0.15, scaleY: 0.4, opacity: 0.4 }}
                animate={{ scaleX: 1.08, scaleY: 1, opacity: 0.85 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '80px 182px' }}
              />
              <motion.circle
                cx="18"
                cy="186"
                r="5"
                fill={currentColor.smoke}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.7 }}
                transition={{ delay: 0.3, duration: 0.45 }}
              />
              <motion.circle
                cx="144"
                cy="184"
                r="4"
                fill={currentColor.liquid}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.7 }}
                transition={{ delay: 0.38, duration: 0.45 }}
              />

              {/* Shattered glass shards scattering & settling */}
              {GLASS_SHARDS.map((shard, idx) => (
                <motion.path
                  key={idx}
                  d={shard.d}
                  fill="url(#glassReflect)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  className="text-stone-400 dark:text-slate-400"
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={{ x: shard.x, y: shard.y, rotate: shard.rotate, opacity: 0.9 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </g>
          )}
        </svg>

        {/* Scaled Eruption & Vapor Wrapper */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-[0.5] sm:scale-[0.65] md:scale-[0.8] lg:scale-100">
          {/* Eruption Particles System */}
          <AnimatePresence>
            {isErupting &&
              particles.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{
                    x: 0,
                    y: -50,
                    scale: 0.4,
                    opacity: 1,
                  }}
                  animate={{
                    x: p.vx * 0.9,
                    y: -50 + p.vy * 0.95,
                    scale: [0.5, 1.4, 0.2],
                    opacity: [1, 0.9, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    boxShadow: `0 0 10px ${currentColor.glow}`,
                  }}
                  className="absolute rounded-full pointer-events-none"
                />
              ))}
          </AnimatePresence>

          {/* Dynamic Vapor Cloud when erupting */}
          <AnimatePresence>
            {isErupting && (
              <motion.div
                initial={{ scale: 0.2, opacity: 0, y: -45 }}
                animate={{
                  scale: [0.3, 1.8, 2.2],
                  opacity: [0, 0.8, 0],
                  y: [-45, -120, -150],
                }}
                transition={{ duration: 1.3, ease: 'easeOut' }}
                className="absolute pointer-events-none rounded-full blur-md"
                style={{
                  width: '60px',
                  height: '60px',
                  backgroundColor: currentColor.smoke,
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Reagent Name below flask */}
      <div className="mt-1.5 sm:mt-3 lg:mt-4 z-10">
        <p className="font-serif text-[10.5px] sm:text-xs lg:text-sm leading-tight font-semibold text-stone-800 dark:text-slate-100 flex items-center justify-center gap-1.5 lg:gap-2 max-w-[185px] sm:max-w-none">
          <span
            className="inline-block w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: currentColor.liquid }}
          />
          <span>
            {currentColor.name[language]}
            {isBroken
              ? language === 'el'
                ? ' (χύθηκε!)'
                : ' (spilled!)'
              : ''}
          </span>
        </p>
      </div>

    </div>
  );
};
