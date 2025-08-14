import { Home, Camera, BookOpen, Trophy, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PulsingOrb } from "./CreativeAnimations";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, color: 'from-[var(--eco-green)] to-green-500' },
    { id: 'report', label: 'Report', icon: Camera, color: 'from-[var(--eco-blue)] to-blue-500' },
    { id: 'learn', label: 'Learn', icon: BookOpen, color: 'from-purple-400 to-purple-500' },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy, color: 'from-[var(--eco-orange)] to-orange-500' },
    { id: 'profile', label: 'Profile', icon: User, color: 'from-pink-400 to-pink-500' }
  ];

  const getTabEmoji = (tabId: string) => {
    const emojis = {
      home: '🏠',
      report: '📸',
      learn: '📚',
      leaderboard: '🏆',
      profile: '👤'
    };
    return emojis[tabId as keyof typeof emojis];
  };

  return (
    <motion.div 
      className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-200/50 px-4 py-2 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Floating background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-4 left-8 w-8 h-8 bg-[var(--eco-green)]/10 rounded-full blur-sm"
          animate={{ 
            x: [0, 20, 0],
            y: [0, -10, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -top-6 right-12 w-6 h-6 bg-[var(--eco-blue)]/10 rounded-full blur-sm"
          animate={{ 
            x: [0, -15, 0],
            y: [0, -8, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="flex items-center justify-around max-w-md mx-auto relative z-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={isActive ? { y: -8 } : { y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Active background with gradient */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${tab.color} rounded-2xl shadow-lg`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}
              </AnimatePresence>

              {/* Floating particles for active tab */}
              <AnimatePresence>
                {isActive && (
                  <motion.div className="absolute inset-0">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/60 rounded-full"
                        initial={{ 
                          x: Math.random() * 40 - 20,
                          y: Math.random() * 40 - 20,
                          scale: 0
                        }}
                        animate={{ 
                          y: [-20, -40],
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.3
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="relative z-10 flex flex-col items-center">
                {/* Icon with morphing animation */}
                <motion.div
                  className="relative"
                  animate={isActive ? { 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  } : {}}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'} transition-colors duration-300`} />
                  
                  {/* Emoji overlay for active state */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="absolute -top-1 -right-1 text-xs"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {getTabEmoji(tab.id)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Label with slide animation */}
                <motion.span
                  className={`text-xs font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-gray-500'
                  }`}
                  animate={isActive ? { y: [0, -2, 0] } : {}}
                  transition={{ duration: 0.6 }}
                >
                  {tab.label}
                </motion.span>

                {/* Pulsing indicator dot */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <PulsingOrb color="bg-white" size="w-2 h-2" />
                  </motion.div>
                )}
              </div>

              {/* Ripple effect on tap */}
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-2xl"
                initial={{ scale: 0, opacity: 0 }}
                whileTap={{ scale: 1.5, opacity: [0, 0.3, 0] }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic tab indicator line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--eco-green)] via-[var(--eco-blue)] to-[var(--eco-orange)]"
        animate={{ 
          scaleX: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  );
}