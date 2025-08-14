import { motion } from 'motion/react';

interface IOSCircularProgressProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color: 'green' | 'blue' | 'orange';
  label: string;
  value: string;
  delay?: number;
}

export function IOSCircularProgress({ 
  progress, 
  size = 72, 
  strokeWidth = 9,
  color,
  label,
  value,
  delay = 0
}: IOSCircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Color mapping with pastel colors
  const colorMap = {
    green: {
      stroke: '#A3D9A5',
      bg: '#A3D9A5',
      shadow: 'rgba(163, 217, 165, 0.25)',
      text: '#6BAE6D'
    },
    blue: {
      stroke: '#64B5F6',
      bg: '#64B5F6', 
      shadow: 'rgba(100, 181, 246, 0.25)',
      text: '#4A9FE7'
    },
    orange: {
      stroke: '#FFB74D',
      bg: '#FFB74D',
      shadow: 'rgba(255, 183, 77, 0.25)',
      text: '#FF9800'
    }
  };

  const colors = colorMap[color];

  return (
    <motion.div 
      className="flex flex-col items-center cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.05,
        y: -3
      }}
      whileTap={{ 
        scale: 0.98
      }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] // iOS easing curve
      }}
    >
      {/* Circular Progress Container */}
      <div className="relative mb-3">
        {/* Subtle glow/shadow */}
        <div 
          className="absolute inset-0 rounded-full blur-md opacity-30"
          style={{
            backgroundColor: colors.shadow,
            transform: 'scale(1.1)'
          }}
        />
        
        {/* Main Progress Circle */}
        <div className="relative">
          <svg
            width={size}
            height={size}
            className="transform -rotate-90"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.04))' }}
          >
            {/* Background Circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#F0F2F5"
              strokeWidth={strokeWidth}
              fill="transparent"
              className="opacity-100"
            />
            
            {/* Progress Circle */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={colors.stroke}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{
                duration: 1.2,
                delay: delay + 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              style={{
                filter: 'drop-shadow(0 1px 3px rgba(0, 0, 0, 0.1))'
              }}
            />
          </svg>
          
          {/* Percentage Text - Perfectly Centered */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: delay + 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            <span 
              className="font-bold leading-none select-none"
              style={{ 
                fontSize: `${size * 0.22}px`,
                color: colors.text,
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif',
                letterSpacing: '-0.02em'
              }}
            >
              {Math.round(progress)}%
            </span>
          </motion.div>
        </div>
      </div>
      
      {/* Label and Value */}
      <motion.div 
        className="text-center space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: 0.4, 
          delay: delay + 1,
          ease: "easeOut"
        }}
      >
        <p 
          className="text-xs font-medium leading-tight"
          style={{ 
            color: '#8E8E93',
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif'
          }}
        >
          {label}
        </p>
        <p 
          className="font-semibold leading-tight"
          style={{ 
            fontSize: '13px',
            color: colors.text,
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif',
            letterSpacing: '-0.01em'
          }}
        >
          {value}
        </p>
      </motion.div>
    </motion.div>
  );
}

// Enhanced container component for the dashboard
export function IOSProgressGroup({ 
  className = "",
  children 
}: { 
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div 
      className={`grid grid-cols-3 gap-6 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      {children}
    </motion.div>
  );
}