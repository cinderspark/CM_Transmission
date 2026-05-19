"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

interface BurnoutEffectProps {
  active: boolean;
  className?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  driftX: number;
  duration: number;
}

export default function BurnoutEffect({ active, className = "" }: BurnoutEffectProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const idRef = useRef(0);

  const spawnBurst = useCallback(() => {
    const batch: Particle[] = Array.from({ length: 28 }, () => {
      idRef.current += 1;
      return {
        id: idRef.current,
        x: 8 + Math.random() * 84,
        y: 55 + Math.random() * 30,
        size: 12 + Math.random() * 36,
        opacity: 0.25 + Math.random() * 0.45,
        driftX: (Math.random() - 0.5) * 120,
        duration: 0.6 + Math.random() * 0.9,
      };
    });
    setParticles((prev) => [...prev.slice(-40), ...batch]);
  }, []);

  useEffect(() => {
    if (!active) return;
    spawnBurst();
    const interval = setInterval(spawnBurst, 180);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setParticles([]);
    }, 2200);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [active, spawnBurst]);

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
      initial={false}
    >
      {/* Speed lines */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={`line-${i}`}
                className="absolute h-px bg-gradient-to-r from-transparent via-safety-orange/60 to-transparent"
                style={{
                  top: `${20 + i * 6}%`,
                  left: "-20%",
                  width: "140%",
                }}
                animate={{ x: ["0%", "8%"], opacity: [0, 0.7, 0] }}
                transition={{
                  duration: 0.35,
                  repeat: Infinity,
                  delay: i * 0.04,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smoke particles — GPU-friendly transforms only */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-gradient-to-br from-metallic-300/50 via-charcoal-700/40 to-transparent blur-md will-change-transform"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
            animate={{
              opacity: [0, p.opacity, 0],
              scale: [0.4, 1.6, 2.2],
              x: p.driftX,
              y: -80 - Math.random() * 60,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: p.duration, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* Tire streak glow */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute bottom-[18%] left-[12%] right-[12%] h-3 rounded-full bg-safety-orange/30 blur-xl"
            initial={{ scaleX: 0.2, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 0.6] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
