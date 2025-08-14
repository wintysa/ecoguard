import { Camera, Scan, Send, X, CheckCircle2, Zap, Sparkles, Target, Eye } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MorphingButton, 
  InteractiveMascot, 
  CelebrationExplosion, 
  PulsingOrb,
  CreativeProgressRing
} from "./CreativeAnimations";

export function ReportWasteScreen() {
  const [step, setStep] = useState<'camera' | 'scanning' | 'preview' | 'submitted'>('camera');
  const [detectedType, setDetectedType] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [celebration, setCelebration] = useState(false);
  const [scanningAnimation, setScanningAnimation] = useState(false);

  useEffect(() => {
    if (step === 'scanning') {
      setScanningAnimation(true);
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setDetectedType('Plastic Bottle');
            setStep('preview');
            setScanningAnimation(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleTakePhoto = () => {
    setScanProgress(0);
    setStep('scanning');
  };

  const handleSubmit = () => {
    const points = Math.floor(Math.random() * 100) + 50;
    setPointsEarned(points);
    setCelebration(true);
    setStep('submitted');
    setTimeout(() => {
      setCelebration(false);
      setStep('camera');
    }, 3000);
  };

  if (step === 'submitted') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)] relative overflow-hidden">
        <CelebrationExplosion trigger={celebration} />
        
        {/* Floating success elements */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-white/20 rounded-full"
              initial={{ 
                x: Math.random() * 400,
                y: Math.random() * 600,
                scale: 0
              }}
              animate={{ 
                y: [null, -100],
                scale: [0, 1, 0],
                rotate: 360
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </motion.div>

        <motion.div
          className="relative z-10 text-center text-white"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <motion.div
            className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center mb-8 mx-auto"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity
            }}
          >
            <CheckCircle2 className="w-16 h-16" />
          </motion.div>
          
          <motion.h1
            className="text-4xl font-bold mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ 
              duration: 1,
              repeat: Infinity
            }}
          >
            AMAZING! 🎉
          </motion.h1>
          
          <motion.div
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
          >
            +{pointsEarned}
          </motion.div>
          
          <p className="text-xl mb-2">Eco Points Earned!</p>
          <p className="text-sm opacity-90 mb-6">Your waste report is making the world cleaner! 🌍</p>
          
          <motion.div
            className="flex justify-center gap-4"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
              🌱 Planet Helper
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
              🏆 Impact Maker
            </Badge>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (step === 'preview') {
    return (
      <div className="flex flex-col min-h-screen bg-[var(--eco-white)] relative overflow-hidden">
        {/* Animated header */}
        <motion.div 
          className="flex items-center justify-between p-4 pt-12 bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] text-white rounded-b-3xl"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <MorphingButton 
            onClick={() => setStep('camera')}
            className="bg-white/20 hover:bg-white/30 rounded-full p-2"
          >
            <X className="w-5 h-5" />
          </MorphingButton>
          
          <motion.h1 
            className="text-lg font-bold"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🤖 AI Detection Results
          </motion.h1>
          
          <InteractiveMascot 
            emoji="🎯"
            messages={[
              "Perfect shot! 📸",
              "AI analysis complete! 🧠",
              "Great find! 🌟"
            ]}
          />
        </motion.div>

        {/* 3D Image Preview with holographic effect */}
        <div className="flex-1 px-4 pb-4 -mt-6 relative z-10">
          <motion.div 
            className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl h-80 mb-6 overflow-hidden shadow-2xl"
            initial={{ scale: 0.8, rotateY: -30 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Holographic scanning lines */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-[var(--eco-green)]/20 via-transparent to-[var(--eco-blue)]/20"
              animate={{ 
                y: [-400, 400],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Mock detected object */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-8xl"
                animate={{ 
                  rotateY: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity
                }}
              >
                📷
              </motion.div>
            </div>
            
            {/* Detection overlay */}
            <motion.div
              className="absolute top-4 left-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Badge className="bg-[var(--eco-green)] text-white hover:bg-[var(--eco-green)] shadow-lg">
                <Scan className="w-3 h-3 mr-1" />
                Detected with 95% confidence
              </Badge>
            </motion.div>
            
            {/* 3D detection frame */}
            <motion.div
              className="absolute inset-8 border-2 border-[var(--eco-green)] rounded-xl"
              animate={{ 
                borderColor: ["#A3D9A5", "#64B5F6", "#FFB74D", "#A3D9A5"],
                boxShadow: [
                  "0 0 20px rgba(163, 217, 165, 0.5)",
                  "0 0 20px rgba(100, 181, 246, 0.5)",
                  "0 0 20px rgba(255, 183, 77, 0.5)",
                  "0 0 20px rgba(163, 217, 165, 0.5)"
                ]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity
              }}
            />
          </motion.div>

          {/* Interactive Detection Results */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 bg-white border-0 rounded-3xl shadow-2xl mb-6 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[var(--eco-green)]/5 to-[var(--eco-blue)]/5"
                animate={{ 
                  x: [-100, 400, -100]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[var(--eco-blue)] to-purple-500 flex items-center justify-center shadow-lg"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity
                    }}
                  >
                    <span className="text-white text-2xl">🍼</span>
                  </motion.div>
                  
                  <div className="flex-1">
                    <motion.h3 
                      className="text-xl font-bold text-gray-800 mb-1"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {detectedType}
                    </motion.h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-[var(--eco-green)] text-white hover:bg-[var(--eco-green)]">
                        ♻️ Recyclable
                      </Badge>
                      <Badge variant="secondary">
                        <Eye className="w-3 h-3 mr-1" />
                        95% confidence
                      </Badge>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity
                    }}
                  >
                    <Badge className="bg-gradient-to-r from-[var(--eco-yellow)] to-[var(--eco-orange)] text-gray-700 hover:from-[var(--eco-orange)] hover:to-red-400 px-3 py-1 text-sm">
                      <Sparkles className="w-3 h-3 mr-1" />
                      +50 points
                    </Badge>
                  </motion.div>
                </div>
                
                {/* Interactive mascot feedback */}
                <motion.div 
                  className="bg-gradient-to-r from-[var(--eco-yellow)] to-yellow-200 p-4 rounded-3xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-start gap-3">
                    <InteractiveMascot 
                      emoji="🤖"
                      messages={[
                        "Fantastic! This plastic bottle can be recycled! ♻️",
                        "You're helping reduce ocean pollution! 🌊",
                        "Keep up the amazing work, eco warrior! 💪",
                        "Every bottle recycled saves marine life! 🐟"
                      ]}
                    />
                    <div className="flex-1">
                      <motion.p 
                        className="text-sm font-bold text-gray-800 mb-1"
                        animate={{ color: ["#374151", "#059669", "#374151"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        EcoBot Analysis:
                      </motion.p>
                      <p className="text-sm text-gray-700">
                        "Perfect find! This plastic bottle can be recycled into new products. 
                        You're making a real difference! 🌟"
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Interactive Environmental Impact */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          >
            <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-0 rounded-3xl shadow-lg mb-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <motion.div
                  whileHover={{ y: -5, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl mb-1">🌊</div>
                  <p className="text-xs text-gray-600">Ocean Impact</p>
                  <p className="font-bold text-blue-600">-0.5kg plastic</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ y: -5, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl mb-1">🌱</div>
                  <p className="text-xs text-gray-600">CO₂ Saved</p>
                  <p className="font-bold text-green-600">-1.2kg CO₂</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ y: -5, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl mb-1">⚡</div>
                  <p className="text-xs text-gray-600">Energy Saved</p>
                  <p className="font-bold text-yellow-600">2.3 kWh</p>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Ultimate Submit Button */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 150 }}
          >
            <MorphingButton 
              onClick={handleSubmit}
              className="w-full h-16 bg-gradient-to-r from-[var(--eco-green)] via-[var(--eco-blue)] to-purple-500 hover:from-purple-500 hover:via-pink-500 hover:to-[var(--eco-orange)] text-white rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 opacity-0"
                whileHover={{ opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="relative z-10 flex items-center justify-center gap-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Send className="w-6 h-6" />
                </motion.div>
                <div className="text-center">
                  <p className="text-lg font-bold">Submit Report</p>
                  <p className="text-sm opacity-90">Earn your eco points! 🌟</p>
                </div>
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
            </MorphingButton>
          </motion.div>
        </div>
      </div>
    );
  }

  if (step === 'scanning') {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        {/* Scanning animation overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[var(--eco-green)]/20 via-transparent to-[var(--eco-blue)]/20"
          animate={{ 
            y: [-100, 800],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <div className="flex-1 flex items-center justify-center p-4">
          <motion.div
            className="text-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <motion.div
              className="w-32 h-32 mx-auto mb-8 relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <CreativeProgressRing 
                progress={scanProgress} 
                size={128} 
                strokeWidth={8}
                color="stroke-[var(--eco-green)]"
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center text-4xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                🔍
              </motion.div>
            </motion.div>
            
            <motion.h2
              className="text-2xl font-bold mb-4"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              AI Scanning...
            </motion.h2>
            
            <motion.p
              className="text-lg mb-2"
              animate={{ x: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Analyzing waste material 🤖
            </motion.p>
            
            <motion.div
              className="text-[var(--eco-green)] font-bold"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              {scanProgress}% Complete
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[var(--eco-white)] to-gray-100 relative overflow-hidden">
      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 right-8 w-24 h-24 bg-[var(--eco-green)]/10 rounded-full blur-2xl"
        animate={{ 
          scale: [1, 1.5, 1],
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-40 left-8 w-32 h-32 bg-[var(--eco-blue)]/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Enhanced Header */}
      <motion.div 
        className="flex items-center justify-center p-4 pt-12 relative z-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          className="text-2xl font-bold bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] bg-clip-text text-transparent"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          📸 Scan Waste
        </motion.h1>
      </motion.div>

      {/* Ultra-Creative Camera Interface */}
      <div className="flex-1 px-4 pb-4 relative z-10">
        <motion.div 
          className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl h-96 mb-8 overflow-hidden shadow-2xl"
          initial={{ scale: 0.9, rotateX: 20 }}
          animate={{ scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Animated viewfinder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-white text-center"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Camera className="w-20 h-20 mx-auto mb-4 opacity-60" />
              <p className="text-xl opacity-80">Point camera at waste</p>
              <motion.p
                className="text-sm opacity-60 mt-2"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                AI will detect and classify automatically
              </motion.p>
            </motion.div>
          </div>
          
          {/* Dynamic scanning grid */}
          <motion.div
            className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 p-8 opacity-20"
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {[...Array(36)].map((_, i) => (
              <motion.div
                key={i}
                className="border border-[var(--eco-green)] rounded-sm"
                animate={{ 
                  borderColor: [
                    "rgba(163, 217, 165, 0.3)",
                    "rgba(100, 181, 246, 0.5)",
                    "rgba(163, 217, 165, 0.3)"
                  ]
                }}
                transition={{ 
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.05
                }}
              />
            ))}
          </motion.div>
          
          {/* AR-style corner brackets */}
          {[
            { position: "top-8 left-8", rotation: "0deg" },
            { position: "top-8 right-8", rotation: "90deg" },
            { position: "bottom-8 left-8", rotation: "-90deg" },
            { position: "bottom-8 right-8", rotation: "180deg" }
          ].map((bracket, i) => (
            <motion.div
              key={i}
              className={`absolute ${bracket.position} w-12 h-12`}
              style={{ rotate: bracket.rotation }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2
              }}
            >
              <div className="w-full h-full border-l-4 border-t-4 border-[var(--eco-green)] rounded-tl-lg" />
            </motion.div>
          ))}
          
          {/* Central target reticle */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div className="w-24 h-24 border-2 border-[var(--eco-green)] rounded-full relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-2 border-[var(--eco-green)] rounded-full" />
              <Target className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-[var(--eco-green)]" />
            </div>
          </motion.div>
        </motion.div>

        {/* Interactive Mascot Tips with Animation */}
        <motion.div
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 150 }}
        >
          <Card className="p-4 bg-gradient-to-r from-[var(--eco-yellow)] via-yellow-200 to-[var(--eco-orange)] border-0 rounded-3xl shadow-xl mb-6 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ 
                x: [-100, 400, -100]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative z-10 flex items-start gap-3">
              <InteractiveMascot 
                emoji="🦸‍♀️"
                messages={[
                  "Look for plastic bottles, cans, or paper! 🔍",
                  "Every scan helps save the planet! 🌍",
                  "You're doing amazing work! 💪",
                  "Ready to make a difference? 🌟"
                ]}
              />
              <div className="flex-1">
                <motion.p 
                  className="text-sm font-bold text-gray-800 mb-1"
                  animate={{ color: ["#374151", "#f59e0b", "#374151"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  EcoHero Tip:
                </motion.p>
                <p className="text-sm text-gray-700">
                  "Position the waste clearly in frame and tap scan! 
                  Our AI will identify the type and calculate your impact! 🚀"
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Ultimate Scan Button */}
        <motion.div 
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        >
          <MorphingButton 
            onClick={handleTakePhoto}
            className="relative"
          >
            <motion.div
              className="w-24 h-24 bg-gradient-to-br from-white to-gray-100 rounded-full shadow-2xl border-4 border-[var(--eco-green)] flex items-center justify-center"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 20px 40px rgba(163, 217, 165, 0.4)"
              }}
              whileTap={{ scale: 0.9 }}
              animate={{ 
                borderColor: [
                  "#A3D9A5",
                  "#64B5F6", 
                  "#FFB74D",
                  "#A3D9A5"
                ]
              }}
              transition={{ 
                borderColor: { duration: 3, repeat: Infinity },
                scale: { type: "spring", stiffness: 300 }
              }}
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)] rounded-full flex items-center justify-center"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity }
                }}
              >
                <Camera className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
            
            {/* Pulsing ring effect */}
            <motion.div
              className="absolute inset-0 border-2 border-[var(--eco-green)] rounded-full"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [1, 0, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity
              }}
            />
          </MorphingButton>
        </motion.div>

        {/* Creative Quick Actions */}
        <motion.div 
          className="flex justify-center gap-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          {[
            { label: "Gallery", icon: "🖼️" },
            { label: "Flash", icon: "⚡" },
            { label: "Settings", icon: "⚙️" }
          ].map((action, index) => (
            <motion.button
              key={index}
              className="px-4 py-2 bg-white rounded-2xl shadow-lg border border-gray-200 text-sm font-medium text-gray-700"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#f9fafb",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="mr-2">{action.icon}</span>
              {action.label}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}