import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
  velocity: { x: number; y: number };
  rotation: number;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    // Safely get window dimensions
    const updateDimensions = () => {
      if (typeof window !== 'undefined') {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight
        });
      }
    };

    updateDimensions();
    
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, []);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const emojis = ['🌱', '♻️', '🌍', '💚', '✨', '🍃', '💎', '⭐'];
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        size: Math.random() * 20 + 10,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        velocity: {
          x: (Math.random() - 0.5) * 2,
          y: (Math.random() - 0.5) * 2
        },
        rotation: Math.random() * 360
      });
    }
    
    setParticles(newParticles);
  }, [dimensions]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-2xl opacity-20"
          initial={{ 
            x: particle.x, 
            y: particle.y,
            rotate: particle.rotation,
            scale: 0
          }}
          animate={{ 
            x: [particle.x, particle.x + 100, particle.x - 50, particle.x],
            y: [particle.y, particle.y - 80, particle.y + 60, particle.y],
            rotate: [particle.rotation, particle.rotation + 360],
            scale: [0, 1, 1, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  );
}

export function PulsingOrb({ color = "bg-[var(--eco-green)]", size = "w-4 h-4" }) {
  return (
    <motion.div
      className={`${size} ${color} rounded-full`}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.6, 1, 0.6]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}

export function MorphingButton({ children, className = "", ...props }: any) {
  return (
    <motion.button
      className={`relative overflow-hidden ${className}`}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        rotateX: 5
      }}
      whileTap={{ 
        scale: 0.95,
        rotateY: -5,
        rotateX: -5
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 opacity-0"
        whileHover={{ opacity: 0.2 }}
        transition={{ duration: 0.3 }}
      />
      {children}
    </motion.button>
  );
}

export function CreativeProgressRing({ 
  progress, 
  size = 80, 
  strokeWidth = 8,
  color = "stroke-[var(--eco-green)]"
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative">
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={color}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <motion.div 
        className="absolute inset-0 flex items-center justify-center text-sm font-bold"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
      >
        {Math.round(progress)}%
      </motion.div>
    </div>
  );
}

export function InteractiveMascot({ 
  emoji = "🦸‍♀️", 
  messages = ["Hi there!", "Great job!", "Keep going!"],
  onInteract
}: {
  emoji?: string;
  messages?: string[];
  onInteract?: () => void;
}) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    setIsActive(true);
    setCurrentMessage((prev) => (prev + 1) % messages.length);
    onInteract?.();
    setTimeout(() => setIsActive(false), 2000);
  };

  return (
    <div className="relative">
      <motion.div
        className="text-4xl cursor-pointer select-none"
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9, rotate: -10 }}
        animate={isActive ? {
          y: [-10, 0, -10],
          rotate: [0, 360, 0]
        } : {}}
        transition={{ duration: 0.5 }}
        onClick={handleClick}
      >
        {emoji}
      </motion.div>
      
      {isActive && (
        <motion.div
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-white px-3 py-2 rounded-xl shadow-lg text-sm font-medium text-gray-800 whitespace-nowrap z-10"
          initial={{ opacity: 0, scale: 0, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 10 }}
        >
          {messages[currentMessage]}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white rotate-45"></div>
        </motion.div>
      )}
    </div>
  );
}

export function CelebrationExplosion({ trigger }: { trigger: boolean }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);

  useEffect(() => {
    if (trigger) {
      const newParticles = [];
      const emojis = ['🎉', '✨', '🌟', '💫', '🎊', '🏆', '💚', '🌱'];
      
      for (let i = 0; i < 12; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 300 - 150,
          y: Math.random() * 300 - 150,
          emoji: emojis[Math.floor(Math.random() * emojis.length)]
        });
      }
      
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 2000);
    }
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-2xl"
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ 
            x: particle.x, 
            y: particle.y, 
            scale: [0, 1.5, 0],
            opacity: [1, 1, 0],
            rotate: 360
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  );
}