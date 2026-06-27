import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        // Random incremental speed for visual realism
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020204]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* Abstract Glowing Aura behind the loader */}
        <div className="absolute w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[80px] animate-pulse-glow" />
        <div className="absolute w-[200px] h-[200px] bg-cyan-500/10 rounded-full blur-[60px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

        <div className="relative flex flex-col items-center">
          {/* Neon Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 flex items-center gap-3"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px] neon-glow-purple">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-black text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                M
              </div>
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 opacity-30 blur-sm" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                MONCHERIX
              </span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-cyan-400">
                WEB SOLUTIONS
              </span>
            </div>
          </motion.div>

          {/* Loading Bar Container */}
          <div className="relative h-[2px] w-64 overflow-hidden rounded-full bg-neutral-900">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-400 to-purple-500"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Progress Percent Text */}
          <motion.div 
            className="mt-4 font-mono text-xs tracking-widest text-neutral-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            INITIALIZING <span className="text-cyan-400 font-bold">{progress}%</span>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
