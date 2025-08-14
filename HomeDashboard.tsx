import { MapPin, Camera, Trophy, Flame, Target, Zap, Sparkles } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { 
  FloatingParticles, 
  MorphingButton, 
  CreativeProgressRing, 
  InteractiveMascot,
  CelebrationExplosion,
  PulsingOrb
} from "./CreativeAnimations";
import { IOSCircularProgress, IOSProgressGroup } from "./IOSCircularProgress";

export function HomeDashboard() {
  const [celebration, setCelebration] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState('morning');
  const [ecoPoints, setEcoPoints] = useState(1240);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('morning');
    else if (hour < 18) setTimeOfDay('afternoon');
    else setTimeOfDay('evening');
  }, []);

  const getGreeting = () => {
    const greetings = {
      morning: { text: "Good morning, Eco Warrior! 🌅", bg: "from-orange-300 to-yellow-300" },
      afternoon: { text: "Afternoon, Planet Saver! ☀️", bg: "from-blue-300 to-cyan-300" },
      evening: { text: "Evening, Green Guardian! 🌙", bg: "from-purple-300 to-pink-300" }
    };
    return greetings[timeOfDay as keyof typeof greetings];
  };

  const handleReportClick = () => {
    setCelebration(true);
    setTimeout(() => setCelebration(false), 100);
  };

  const handleMascotInteract = () => {
    setEcoPoints(prev => prev + 10);
  };

  return (
    <div className="relative flex flex-col gap-6 p-4 pb-20 min-h-screen bg-[var(--eco-white)] overflow-hidden">
      <FloatingParticles />
      <CelebrationExplosion trigger={celebration} />
      
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute top-20 right-4 w-32 h-32 bg-gradient-to-br from-[var(--eco-green)]/10 to-[var(--eco-blue)]/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute bottom-40 left-0 w-24 h-24 bg-gradient-to-br from-[var(--eco-orange)]/10 to-[var(--eco-yellow)]/10 rounded-full blur-2xl"
        animate={{ 
          x: [-20, 20, -20],
          y: [0, -30, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Dynamic Top Bar */}
      <motion.div 
        className="flex items-center justify-between pt-4 relative z-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9, rotate: 360 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)] flex items-center justify-center shadow-lg">
              <span className="text-white">🌱</span>
            </div>
            <PulsingOrb />
          </motion.div>
          
          <div>
            <motion.h1 
              className="text-xl font-bold bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              EcoGuard
            </motion.h1>
            <motion.div 
              className="flex items-center gap-1 text-sm text-gray-600"
              whileHover={{ x: 5 }}
            >
              <MapPin className="w-3 h-3" />
              <span>Jakarta, Indonesia</span>
            </motion.div>
          </div>
        </div>
        
        <InteractiveMascot 
          emoji="🦸‍♀️"
          messages={[
            getGreeting().text,
            "Ready to save the planet?",
            "You're amazing! 💚",
            "Let's make a difference!"
          ]}
          onInteract={handleMascotInteract}
        />
      </motion.div>

      {/* Dynamic Greeting Card */}
      <motion.div
        className={`relative p-4 rounded-3xl bg-gradient-to-r ${getGreeting().bg} shadow-lg overflow-hidden`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        whileHover={{ scale: 1.02, rotateY: 5 }}
      >
        <motion.div
          className="absolute inset-0 bg-white/20"
          animate={{ 
            x: [-100, 400],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <div className="relative z-10">
          <p className="text-gray-700 font-medium">{getGreeting().text}</p>
          <p className="text-sm text-gray-600 mt-1">
            {ecoPoints >= 1240 ? "You gained +10 points! 🎉" : "Let's start the day right!"}
          </p>
        </div>
      </motion.div>

      {/* Ultra-Creative Report Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
      >
        <MorphingButton 
          onClick={handleReportClick}
          className="w-full h-20 bg-gradient-to-r from-[var(--eco-green)] via-[var(--eco-blue)] to-purple-500 text-white rounded-3xl shadow-2xl relative overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-[var(--eco-orange)]"
            initial={{ x: "-100%" }}
            animate={{ x: isHovered ? "0%" : "-100%" }}
            transition={{ duration: 0.5 }}
          />
          
          <div className="relative z-10 flex items-center justify-center gap-4">
            <motion.div
              animate={{ rotate: isHovered ? 360 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <Camera className="w-8 h-8" />
            </motion.div>
            <div className="text-left">
              <motion.p 
                className="text-xl font-bold"
                animate={{ y: isHovered ? -2 : 0 }}
              >
                Report Waste
              </motion.p>
              <motion.p 
                className="text-sm opacity-90"
                animate={{ y: isHovered ? 2 : 0 }}
              >
                Tap to scan & earn points!
              </motion.p>
            </div>
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
        </MorphingButton>
      </motion.div>

      {/* 3D Floating Stats Cards */}
      <motion.div 
        className="grid grid-cols-2 gap-4"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        {/* Streak Counter with Fire Animation */}
        <motion.div
          whileHover={{ 
            rotateY: 15,
            rotateX: 10,
            scale: 1.05,
            z: 50
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <Card className="p-4 bg-gradient-to-br from-[var(--eco-orange)] to-red-400 border-0 rounded-3xl shadow-2xl relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 opacity-0"
              whileHover={{ opacity: 0.8 }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="relative z-10 flex items-center gap-3">
              <motion.div 
                className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity
                }}
              >
                <Flame className="w-6 h-6 text-white" />
              </motion.div>
              <div className="text-white">
                <motion.p 
                  className="text-3xl font-bold"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity
                  }}
                >
                  7
                </motion.p>
                <p className="text-sm opacity-90">Day Streak</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Points with Dynamic Counter */}
        <motion.div
          whileHover={{ 
            rotateY: -15,
            rotateX: 10,
            scale: 1.05,
            z: 50
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <Card className="p-4 bg-gradient-to-br from-[var(--eco-blue)] to-purple-500 border-0 rounded-3xl shadow-2xl relative overflow-hidden">
            <motion.div
              className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-6 -mt-6"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity
              }}
            />
            
            <div className="relative z-10 flex items-center gap-3">
              <motion.div 
                className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Trophy className="w-6 h-6 text-white" />
              </motion.div>
              <div className="text-white">
                <motion.p 
                  className="text-3xl font-bold"
                  key={ecoPoints}
                  initial={{ scale: 1.2, color: "#ffff00" }}
                  animate={{ scale: 1, color: "#ffffff" }}
                  transition={{ duration: 0.5 }}
                >
                  {ecoPoints.toLocaleString()}
                </motion.p>
                <p className="text-sm opacity-90">Eco Points</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Interactive Progress Visualization */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 150 }}
      >
        <Card className="p-6 bg-white border-0 rounded-3xl shadow-xl relative overflow-hidden" style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)'
        }}>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[var(--eco-green)]/5 to-[var(--eco-blue)]/5"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-gray-800">This Week's Impact</h2>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9, rotate: -10 }}
              >
                <Badge className="bg-gradient-to-r from-[var(--eco-yellow)] to-yellow-300 text-gray-700 hover:from-yellow-300 hover:to-[var(--eco-orange)] shadow-lg">
                  <Zap className="w-3 h-3 mr-1" />
                  ↗️ +12%
                </Badge>
              </motion.div>
            </div>
            
            <IOSProgressGroup>
              <IOSCircularProgress 
                progress={85} 
                color="green" 
                label="Reports" 
                value="23 items"
                delay={0}
              />
              <IOSCircularProgress 
                progress={70} 
                color="blue" 
                label="Collected" 
                value="156kg"
                delay={0.1}
              />
              <IOSCircularProgress 
                progress={89} 
                color="orange" 
                label="Accuracy" 
                value="89%"
                delay={0.2}
              />
            </IOSProgressGroup>
          </div>
        </Card>
      </motion.div>

      {/* Morphing Daily Mission */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
        whileHover={{ 
          scale: 1.02,
          rotateY: 5,
          rotateX: 2
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Card className="p-6 bg-gradient-to-r from-[var(--eco-yellow)] via-yellow-200 to-[var(--eco-orange)] border-0 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Floating geometric shapes */}
          <motion.div
            className="absolute top-2 right-4 w-6 h-6 bg-white/20 rounded-full"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-4 left-6 w-4 h-4 bg-white/20 rounded-full"
            animate={{ 
              x: [0, 10, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <motion.div 
                className="w-12 h-12 rounded-2xl bg-[var(--eco-orange)] flex items-center justify-center shadow-lg"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity
                }}
              >
                <Target className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">Daily Mission</h3>
                <p className="text-sm text-gray-700">Report 3 waste items today</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Progress: <span className="font-bold">1/3</span>
              </div>
              <div className="relative w-24 h-3 bg-white/50 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-[var(--eco-orange)] rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "33%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  animate={{ 
                    x: ["-100%", "100%"]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Floating Community Impact with Parallax */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        whileInView={{ scale: [1, 1.02, 1] }}
        viewport={{ once: true }}
      >
        <Card className="p-6 bg-white border-0 rounded-3xl shadow-xl relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[var(--eco-green)]/5 via-[var(--eco-blue)]/5 to-purple-500/5"
            animate={{ 
              rotate: [0, 1, 0],
              scale: [1, 1.01, 1]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <div className="relative z-10">
            <motion.h2 
              className="text-lg font-bold text-gray-800 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              🌍 Community Impact
            </motion.h2>
            <div className="space-y-4">
              {[
                { label: "Jakarta East", value: "+2.3kg today", color: "text-[var(--eco-green)]", emoji: "📍" },
                { label: "Your School", value: "#3 this week", color: "text-[var(--eco-blue)]", emoji: "🏫" },
                { label: "Global Goal", value: "76% achieved", color: "text-[var(--eco-orange)]", emoji: "🌎" }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 hover:bg-gray-100"
                  whileHover={{ 
                    scale: 1.02,
                    x: 5,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                  <motion.span 
                    className={`font-bold ${item.color}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.value}
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}