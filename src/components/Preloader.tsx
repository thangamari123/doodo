import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoWhite from '../assets/Doodowhite.png';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    // Smoothest possible progress logic
    let startTimestamp: number;
    const duration = 2000; // Fast and simple 2s load

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const p = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(Math.floor(p));

      if (elapsed < duration) {
        window.requestAnimationFrame(step);
      } else {
        setTimeout(() => setIsLoading(false), 300);
      }
    };

    window.requestAnimationFrame(step);

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="simple-preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.6, ease: "easeInOut" }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        >
          {/* Small, Smooth Pulse Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: [0.4, 1, 0.4],
              y: 0,
              transition: { 
                opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 0.8, ease: "easeOut" }
              }
            }}
            className="mb-8"
          >
            <img src={logoWhite} alt="Logo" className="h-10 md:h-12 w-auto object-contain" />
          </motion.div>

          {/* Minimalist 1px Progress Bar */}
          <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
              className="absolute inset-0 bg-white"
            />
          </div>

          {/* Tiny smooth percentage */}
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            className="mt-4 text-[10px] font-medium text-white tracking-widest tabular-nums"
          >
            {progress}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
