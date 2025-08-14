import { Settings, Share2, Gift, Star, Trophy, Target, Flame, Recycle } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { IOSCircularProgress, IOSProgressGroup } from "./IOSCircularProgress";

export function ProfileScreen() {
  const userLevel = 12;
  const currentXP = 2420;
  const nextLevelXP = 2800;
  const progressToNext = ((currentXP % 1000) / (nextLevelXP % 1000)) * 100;

  const achievements = [
    {
      id: 1,
      title: "Sapu Jagat",
      description: "Report 100 waste items",
      icon: "🧹",
      unlocked: true,
      rarity: "legendary",
      progress: 100,
      total: 100
    },
    {
      id: 2,
      title: "Eco Streak Master",
      description: "7-day reporting streak",
      icon: "🔥",
      unlocked: true,
      rarity: "epic",
      progress: 7,
      total: 7
    },
    {
      id: 3,
      title: "Plastic Hunter",
      description: "Report 50 plastic items",
      icon: "🍼",
      unlocked: true,
      rarity: "rare",
      progress: 50,
      total: 50
    },
    {
      id: 4,
      title: "Ocean Protector",
      description: "Complete ocean quest series",
      icon: "🌊",
      unlocked: false,
      rarity: "epic",
      progress: 2,
      total: 5
    },
    {
      id: 5,
      title: "Community Leader",
      description: "Reach top 10 in leaderboard",
      icon: "👑",
      unlocked: false,
      rarity: "legendary",
      progress: 3,
      total: 10
    },
    {
      id: 6,
      title: "Green Ambassador",
      description: "Share app with 5 friends",
      icon: "📢",
      unlocked: false,
      rarity: "common",
      progress: 1,
      total: 5
    }
  ];

  const stats = [
    { label: "Total Reports", value: "156", icon: "📊", color: "text-[var(--eco-blue)]" },
    { label: "Waste Collected", value: "89.2kg", icon: "♻️", color: "text-[var(--eco-green)]" },
    { label: "Days Active", value: "23", icon: "📅", color: "text-[var(--eco-orange)]" },
    { label: "CO₂ Saved", value: "12.4kg", icon: "🌱", color: "text-green-600" }
  ];

  const rewards = [
    { id: 1, title: "Coffee Voucher", points: 500, icon: "☕", available: true },
    { id: 2, title: "Eco Tote Bag", points: 800, icon: "👜", available: true },
    { id: 3, title: "Plant Pot", points: 1200, icon: "🪴", available: true },
    { id: 4, title: "Solar Charger", points: 2000, icon: "🔋", available: false }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'from-yellow-400 to-orange-500';
      case 'epic': return 'from-purple-400 to-pink-500';
      case 'rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-300 to-gray-400';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'border-yellow-400';
      case 'epic': return 'border-purple-400';
      case 'rare': return 'border-blue-400';
      default: return 'border-gray-300';
    }
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-20 min-h-screen bg-[var(--eco-white)]">
      {/* Header */}
      <div className="flex items-center justify-between pt-4">
        <h1 className="text-2xl font-semibold text-gray-800">Profile</h1>
        <Button variant="ghost" size="sm" className="rounded-full">
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      {/* User Info Card */}
      <Card className="p-6 bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] border-0 rounded-3xl shadow-lg text-white">
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="w-16 h-16 bg-white/20">
            <AvatarFallback className="text-white text-2xl bg-transparent">
              👤
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-1">Alex Eco</h2>
            <p className="text-sm opacity-90 mb-2">📍 Jakarta, Indonesia</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/20">
                Level {userLevel} • Eco Warrior
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 rounded-full">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {userLevel + 1}</span>
            <span>{currentXP}/{nextLevelXP} XP</span>
          </div>
          <Progress value={progressToNext} className="h-3 bg-white/20" />
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4 bg-white border-0 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Achievements</h2>
          <Badge variant="secondary">
            {achievements.filter(a => a.unlocked).length}/{achievements.length}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => (
            <Card 
              key={achievement.id} 
              className={`p-4 border-2 rounded-2xl shadow-lg ${
                achievement.unlocked 
                  ? `bg-gradient-to-br ${getRarityColor(achievement.rarity)} text-white ${getRarityBorder(achievement.rarity)}` 
                  : 'bg-gray-100 border-gray-200'
              }`}
            >
              <div className="text-center">
                <div className={`text-3xl mb-2 ${achievement.unlocked ? '' : 'opacity-50'}`}>
                  {achievement.icon}
                </div>
                <h3 className={`font-semibold text-sm mb-1 ${achievement.unlocked ? 'text-white' : 'text-gray-800'}`}>
                  {achievement.title}
                </h3>
                <p className={`text-xs mb-2 ${achievement.unlocked ? 'text-white/90' : 'text-gray-600'}`}>
                  {achievement.description}
                </p>
                {!achievement.unlocked && (
                  <div className="space-y-1">
                    <div className="text-xs text-gray-600">
                      {achievement.progress}/{achievement.total}
                    </div>
                    <Progress 
                      value={(achievement.progress / achievement.total) * 100} 
                      className="h-2 bg-gray-200" 
                    />
                  </div>
                )}
                {achievement.unlocked && (
                  <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/20 text-xs">
                    Unlocked
                  </Badge>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Rewards Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Redeem Points</h2>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-semibold text-gray-800">{currentXP}</span>
            <span className="text-sm text-gray-600">points</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {rewards.map((reward) => (
            <Card key={reward.id} className="p-4 bg-white border-0 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-3xl mb-2">{reward.icon}</div>
                <h3 className="font-semibold text-sm mb-1 text-gray-800">{reward.title}</h3>
                <p className="text-xs text-[var(--eco-blue)] font-medium mb-3">
                  {reward.points} points
                </p>
                <Button 
                  size="sm" 
                  className={`w-full rounded-full text-xs ${
                    reward.available && currentXP >= reward.points
                      ? 'bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] text-white hover:scale-105'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!reward.available || currentXP < reward.points}
                >
                  {reward.available && currentXP >= reward.points ? (
                    <>
                      <Gift className="w-3 h-3 mr-1" />
                      Redeem
                    </>
                  ) : currentXP < reward.points ? (
                    `Need ${reward.points - currentXP} more`
                  ) : (
                    'Coming Soon'
                  )}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" className="h-12 rounded-2xl bg-white border-gray-200">
          <Target className="w-4 h-4 mr-2" />
          Set Goals
        </Button>
        <Button variant="outline" className="h-12 rounded-2xl bg-white border-gray-200">
          <Recycle className="w-4 h-4 mr-2" />
          Impact Report
        </Button>
      </div>
    </div>
  );
}