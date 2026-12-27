import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InitialLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.max(3, Math.floor((100 - prev) * 0.22));
        return Math.min(100, prev + increment);
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => {
        setIsDone(true);
        setTimeout(() => {
          onComplete?.();
        }, 420);
      }, 180);
      return () => clearTimeout(exitTimer);
    }
  }, [progress, onComplete]);

  const handleSkip = () => {
    setIsDone(true);
    setTimeout(() => {
      onComplete?.();
    }, 260);
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-[99999] bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 select-none cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xs flex flex-col items-center"
          >
            {/* Clean Architectural Monogram */}
            <div className="w-12 h-12 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] flex items-center justify-center font-mono font-bold text-base tracking-tight text-[var(--text-primary)] mb-5">
              MF
            </div>

            {/* Crisp Editorial Identity */}
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1">
              Mohamed Fawzy
            </h1>
            <p className="text-xs font-mono text-[var(--text-muted)] mb-7">
              Junior Flutter Mobile Engineer
            </p>

            {/* Minimalist Hairline Progress Track (Zero Shadow, Zero Glow) */}
            <div className="w-full h-[2px] rounded-full bg-[var(--border-default)] overflow-hidden mb-3">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-sky-500 transition-[width] duration-75 ease-out"
              />
            </div>

            {/* Subtle Status & Tabular Percentage */}
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>{progress >= 100 ? 'Ready' : 'Loading portfolio'}</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
