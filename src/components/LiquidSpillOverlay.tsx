import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpillState } from '../context/AppContext';

interface LiquidSpillOverlayProps {
  spill: SpillState | null;
}

const DRIP_STREAKS = [
  { x: '6%', width: '3.2%', height: '38vh', delay: 0.08, duration: 1.5 },
  { x: '14%', width: '1.6%', height: '22vh', delay: 0.22, duration: 1.3 },
  { x: '24%', width: '2.4%', height: '30vh', delay: 0.14, duration: 1.65 },
  { x: '37%', width: '1.4%', height: '16vh', delay: 0.3, duration: 1.25 },
  { x: '52%', width: '2.0%', height: '18vh', delay: 0.18, duration: 1.4 },
  { x: '66%', width: '2.8%', height: '32vh', delay: 0.12, duration: 1.7 },
  { x: '78%', width: '1.8%', height: '24vh', delay: 0.26, duration: 1.45 },
  { x: '87%', width: '3.5%', height: '44vh', delay: 0.05, duration: 1.8 },
  { x: '94%', width: '2.0%', height: '26vh', delay: 0.2, duration: 1.5 },
];

const EDGE_DROPLETS = [
  { top: '18%', left: '4%', size: 22, delay: 0.45 },
  { top: '28%', right: '6%', size: 30, delay: 0.38 },
  { top: '42%', left: '2.5%', size: 16, delay: 0.62 },
  { top: '53%', right: '3.5%', size: 20, delay: 0.54 },
  { top: '67%', left: '7%', size: 28, delay: 0.7 },
  { top: '74%', right: '8%', size: 18, delay: 0.66 },
  { top: '86%', left: '12%', size: 14, delay: 0.8 },
  { top: '82%', right: '14%', size: 24, delay: 0.74 },
  { top: '12%', right: '22%', size: 12, delay: 0.5 },
  { top: '48%', left: '1.5%', size: 12, delay: 0.78 },
];

export const LiquidSpillOverlay: React.FC<LiquidSpillOverlayProps> = ({ spill }) => {
  return (
    <AnimatePresence>
      {spill && (
        <motion.div
          key="liquid-spill-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 pointer-events-none overflow-hidden z-[5]"
          aria-hidden="true"
        >
          {/* Soft translucent edge tint so body text stays crisp and readable */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 65% 40% at 78% 12%, ${spill.liquid}24 0%, transparent 72%), radial-gradient(ellipse 55% 38% at 15% 88%, ${spill.liquid}22 0%, transparent 70%), radial-gradient(ellipse 45% 30% at 92% 72%, ${spill.smoke}18 0%, transparent 72%)`,
            }}
          />

          {/* Top spilled wave pouring downward */}
          <motion.div
            initial={{ y: '-100%', opacity: 0.65 }}
            animate={{ y: '0%', opacity: 0.24 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 right-0 h-28 sm:h-36 md:h-40"
          >
            <svg
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M0,0 L1440,0 L1440,108 C1365,155 1295,62 1215,120 C1140,175 1070,130 985,84 C910,44 830,152 740,114 C650,76 585,42 495,98 C405,152 340,168 255,96 C175,28 95,146 0,94 Z"
                fill={spill.liquid}
              />
            </svg>
          </motion.div>

          {/* Hanging translucent liquid drip streaks */}
          {DRIP_STREAKS.map((drip, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 0.16 }}
              transition={{
                duration: drip.duration,
                delay: drip.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                left: drip.x,
                width: drip.width,
                minWidth: '8px',
                maxWidth: '34px',
                height: drip.height,
                transformOrigin: 'top center',
                background: `linear-gradient(180deg, ${spill.liquid} 0%, ${spill.smoke} 82%, transparent 100%)`,
              }}
              className="absolute top-0 rounded-b-full"
            />
          ))}

          {/* Non-invasive side/margin droplets */}
          {EDGE_DROPLETS.map((drop, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0, y: -24 }}
              animate={{ scale: 1, opacity: 0.2, y: 0 }}
              transition={{
                duration: 0.9,
                delay: drop.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                top: drop.top,
                left: drop.left,
                right: drop.right,
                width: `${drop.size}px`,
                height: `${drop.size * 1.15}px`,
                background: `radial-gradient(circle at 35% 30%, ${spill.smoke}, ${spill.liquid})`,
                borderRadius: '54% 46% 52% 48% / 44% 52% 48% 56%',
              }}
              className="absolute"
            />
          ))}

          {/* Gentle bottom puddle gathering at viewport bottom */}
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 0.18 }}
            transition={{ duration: 1.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 h-20 sm:h-28 md:h-32"
          >
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M0,160 L1440,160 L1440,68 C1340,26 1250,104 1140,72 C1025,38 945,18 825,62 C700,108 615,88 505,52 C390,14 290,94 180,68 C95,48 45,76 0,58 Z"
                fill={spill.liquid}
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
