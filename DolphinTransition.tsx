import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface DolphinTransitionProps {
  isActive: boolean;
  onComplete?: () => void;
}

export function DolphinTransition({ isActive, onComplete }: DolphinTransitionProps) {
  const [animationPhase, setAnimationPhase] = useState<'hidden' | 'jumping' | 'diving' | 'complete'>('hidden');

  useEffect(() => {
    if (isActive) {
      setAnimationPhase('jumping');
      
      // Phase timing
      const jumpTimer = setTimeout(() => setAnimationPhase('diving'), 200);
      const completeTimer = setTimeout(() => {
        setAnimationPhase('complete');
        onComplete?.();
      }, 400);

      return () => {
        clearTimeout(jumpTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setAnimationPhase('hidden');
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.1 }}
    >
      {/* Subtle background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-cyan-50/80 to-blue-100/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      {/* Water surface line */}
      <motion.div
        className="absolute w-full h-1 bg-gradient-to-r from-transparent via-[var(--eco-blue)]/30 to-transparent"
        style={{ top: '60%' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* Dolphin */}
      <motion.div
        className="relative"
        initial={{ y: 40, x: -20, rotate: 15 }}
        animate={{
          y: animationPhase === 'jumping' ? -30 : animationPhase === 'diving' ? 60 : -30,
          x: animationPhase === 'diving' ? 20 : -20,
          rotate: animationPhase === 'jumping' ? -15 : animationPhase === 'diving' ? 45 : -15,
        }}
        transition={{
          duration: animationPhase === 'jumping' ? 0.2 : 0.2,
          ease: animationPhase === 'jumping' ? "easeOut" : "easeIn",
          type: "spring",
          stiffness: 300,
          damping: 20
        }}
      >
        {/* Dolphin Body */}
        <svg
          width="60"
          height="40"
          viewBox="0 0 60 40"
          className="relative z-10"
        >
          {/* Main body */}
          <motion.ellipse
            cx="25"
            cy="20"
            rx="20"
            ry="12"
            fill="var(--eco-blue)"
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
          
          {/* Belly */}
          <motion.ellipse
            cx="25"
            cy="25"
            rx="15"
            ry="8"
            fill="white"
            opacity="0.9"
          />
          
          {/* Nose/Beak */}
          <motion.ellipse
            cx="42"
            cy="18"
            rx="8"
            ry="5"
            fill="var(--eco-blue)"
          />
          
          {/* Dorsal fin */}
          <motion.path
            d="M15 8 Q20 5 25 8 Q20 12 15 8"
            fill="var(--eco-blue)"
            animate={{ rotate: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "20px 8px" }}
          />
          
          {/* Tail */}
          <motion.g
            animate={{ 
              rotate: [0, 8, -8, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 0.3, 
              repeat: Infinity, 
              ease: "easeInOut",
              repeatType: "reverse"
            }}
            style={{ transformOrigin: "8px 20px" }}
          >
            <path
              d="M5 15 Q0 10 3 20 Q0 30 5 25 Q8 22 8 20 Q8 18 5 15"
              fill="var(--eco-blue)"
            />
            <path
              d="M3 20 Q0 15 2 22 Q0 27 3 25"
              fill="white"
              opacity="0.6"
            />
          </motion.g>
          
          {/* Eye */}
          <motion.circle
            cx="35"
            cy="15"
            r="3"
            fill="white"
          />
          <motion.circle
            cx="36"
            cy="15"
            r="2"
            fill="#2D3748"
            animate={{ 
              scaleY: [1, 0.1, 1],
              opacity: [1, 0.8, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.circle
            cx="36.5"
            cy="14.5"
            r="0.8"
            fill="white"
            opacity="0.9"
          />
          
          {/* Smile */}
          <motion.path
            d="M40 22 Q43 24 46 22"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            animate={{ 
              pathLength: [0.8, 1, 0.8]
            }}
            transition={{ 
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>

        {/* Water droplets around dolphin */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[var(--eco-blue)] rounded-full opacity-60"
            style={{
              left: `${20 + i * 8}px`,
              top: `${15 + (i % 2) * 10}px`,
            }}
            initial={{ scale: 0, y: 0 }}
            animate={{
              scale: [0, 1, 0],
              y: [0, -15, -30],
              x: [0, (i - 3) * 3, (i - 3) * 6],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.05,
              ease: "easeOut"
            }}
          />
        ))}
      </motion.div>

      {/* Splash effect */}
      <motion.div
        className="absolute"
        style={{ top: '60%', left: '50%', transform: 'translateX(-50%)' }}
      >
        {/* Main splash */}
        <motion.div
          className="relative"
          initial={{ scale: 0 }}
          animate={{ 
            scale: animationPhase === 'jumping' ? [0, 1.2, 0.8] : [0.8, 1.5, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: animationPhase === 'jumping' ? 0.3 : 0.25,
            ease: "easeOut"
          }}
        >
          {/* Splash particles */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const distance = 20 + i * 3;
            return (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-[var(--eco-blue)] rounded-full opacity-70"
                style={{
                  left: Math.cos(angle) * distance,
                  top: Math.sin(angle) * distance,
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.7, 0],
                  x: Math.cos(angle) * (distance + 15),
                  y: Math.sin(angle) * (distance + 15),
                }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.02,
                  ease: "easeOut"
                }}
              />
            );
          })}
        </motion.div>

        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0 border-2 border-[var(--eco-blue)] rounded-full opacity-30"
          initial={{ scale: 0 }}
          animate={{ 
            scale: [0, 3, 4],
            opacity: [0.5, 0.2, 0]
          }}
          transition={{ 
            duration: 0.8,
            ease: "easeOut"
          }}
        />
        
        <motion.div
          className="absolute inset-0 border border-cyan-300 rounded-full opacity-40"
          initial={{ scale: 0 }}
          animate={{ 
            scale: [0, 2, 3],
            opacity: [0.6, 0.3, 0]
          }}
          transition={{ 
            duration: 0.6,
            delay: 0.1,
            ease: "easeOut"
          }}
        />
      </motion.div>

      {/* Bubbles floating up */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 border-2 border-cyan-200 rounded-full opacity-40"
          style={{
            left: `${45 + i * 3}%`,
            top: '70%',
          }}
          initial={{ scale: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0.8, 0],
            y: [0, -60, -120, -180],
            x: [0, (i % 2 ? 1 : -1) * 20],
            opacity: [0, 0.6, 0.4, 0]
          }}
          transition={{
            duration: 1.2,
            delay: 0.2 + i * 0.1,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Loading text */}
      <motion.div
        className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        <motion.p 
          className="text-[var(--eco-blue)] font-medium text-sm tracking-wide"
          animate={{ 
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Making a splash...
        </motion.p>
      </motion.div>
    </motion.div>
  );
}