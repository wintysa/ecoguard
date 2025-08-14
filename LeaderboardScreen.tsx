import { Trophy, Users, School, MapPin, Crown, Medal, Award } from "lucide-react";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function LeaderboardScreen() {
  const individualLeaders = [
    {
      id: 1,
      name: "Alex Chen",
      avatar: "🦸‍♂️",
      points: 2850,
      reports: 45,
      rank: 1,
      badge: "Eco Champion",
      streak: 12
    },
    {
      id: 2,
      name: "Maya Sari",
      avatar: "🌟",
      points: 2640,
      reports: 38,
      rank: 2,
      badge: "Green Guardian",
      streak: 8
    },
    {
      id: 3,
      name: "You",
      avatar: "👤",
      points: 2420,
      reports: 34,
      rank: 3,
      badge: "Eco Warrior",
      streak: 7,
      isCurrentUser: true
    },
    {
      id: 4,
      name: "Ravi Kumar",
      avatar: "🎯",
      points: 2180,
      reports: 29,
      rank: 4,
      badge: "Planet Helper",
      streak: 5
    },
    {
      id: 5,
      name: "Sofia Lopez",
      avatar: "⚡",
      points: 1950,
      reports: 26,
      rank: 5,
      badge: "Green Rookie",
      streak: 4
    }
  ];

  const schoolLeaders = [
    {
      id: 1,
      name: "Green Valley High",
      avatar: "🏫",
      points: 15420,
      members: 234,
      rank: 1,
      location: "Jakarta"
    },
    {
      id: 2,
      name: "Eco International School",
      avatar: "🌱",
      points: 14680,
      members: 198,
      rank: 2,
      location: "Bandung"
    },
    {
      id: 3,
      name: "Your School",
      avatar: "🎓",
      points: 13250,
      members: 156,
      rank: 3,
      location: "Jakarta",
      isCurrentUser: true
    }
  ];

  const communityLeaders = [
    {
      id: 1,
      name: "Jakarta Central",
      avatar: "🏙️",
      points: 89420,
      members: 1234,
      rank: 1,
      change: "+5%"
    },
    {
      id: 2,
      name: "Surabaya East",
      avatar: "🌆",
      points: 76850,
      members: 987,
      rank: 2,
      change: "+3%"
    },
    {
      id: 3,
      name: "Bandung North",
      avatar: "🏘️",
      points: 68940,
      members: 834,
      rank: 3,
      change: "+8%"
    }
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-sm font-medium text-gray-500">#{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return "from-yellow-400 to-yellow-500";
    if (rank === 2) return "from-gray-300 to-gray-400";
    if (rank === 3) return "from-amber-400 to-amber-500";
    return "from-gray-100 to-gray-200";
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--eco-white)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] text-white p-6 pt-12 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Leaderboard</h1>
            <p className="text-sm opacity-90">Compete and make impact together! 🏆</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-2">
              <Trophy className="w-8 h-8" />
            </div>
            <p className="text-xs opacity-90">Your Rank</p>
            <p className="font-bold">#3</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-1 p-4 -mt-4">
        <Tabs defaultValue="individual" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white rounded-2xl shadow-lg h-12 p-1">
            <TabsTrigger value="individual" className="rounded-xl">
              <Users className="w-4 h-4 mr-2" />
              Individual
            </TabsTrigger>
            <TabsTrigger value="schools" className="rounded-xl">
              <School className="w-4 h-4 mr-2" />
              Schools
            </TabsTrigger>
            <TabsTrigger value="communities" className="rounded-xl">
              <MapPin className="w-4 h-4 mr-2" />
              Communities
            </TabsTrigger>
          </TabsList>

          {/* Individual Leaderboard */}
          <TabsContent value="individual" className="mt-6 space-y-3">
            {individualLeaders.map((user) => (
              <Card 
                key={user.id} 
                className={`p-4 border-0 rounded-2xl shadow-lg ${
                  user.isCurrentUser 
                    ? 'bg-gradient-to-r from-[var(--eco-yellow)] to-yellow-200 border-2 border-[var(--eco-orange)]' 
                    : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className={`absolute -top-1 -left-1 w-8 h-8 rounded-full bg-gradient-to-r ${getRankColor(user.rank)} flex items-center justify-center`}>
                      {getRankIcon(user.rank)}
                    </div>
                    <Avatar className="w-12 h-12 bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)]">
                      <AvatarFallback className="text-white text-lg">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800">{user.name}</h3>
                      {user.isCurrentUser && (
                        <Badge className="bg-[var(--eco-orange)] text-white hover:bg-[var(--eco-orange)] text-xs">
                          You
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="font-medium text-[var(--eco-blue)]">{user.points.toLocaleString()} pts</span>
                      <span>{user.reports} reports</span>
                      <span className="flex items-center gap-1">
                        🔥 {user.streak}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge variant="secondary" className="text-xs">
                      {user.badge}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Schools Leaderboard */}
          <TabsContent value="schools" className="mt-6 space-y-3">
            {schoolLeaders.map((school) => (
              <Card 
                key={school.id} 
                className={`p-4 border-0 rounded-2xl shadow-lg ${
                  school.isCurrentUser 
                    ? 'bg-gradient-to-r from-[var(--eco-yellow)] to-yellow-200 border-2 border-[var(--eco-orange)]' 
                    : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className={`absolute -top-1 -left-1 w-8 h-8 rounded-full bg-gradient-to-r ${getRankColor(school.rank)} flex items-center justify-center`}>
                      {getRankIcon(school.rank)}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)] flex items-center justify-center text-white text-lg">
                      {school.avatar}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800">{school.name}</h3>
                      {school.isCurrentUser && (
                        <Badge className="bg-[var(--eco-orange)] text-white hover:bg-[var(--eco-orange)] text-xs">
                          Your School
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="font-medium text-[var(--eco-blue)]">{school.points.toLocaleString()} pts</span>
                      <span>{school.members} members</span>
                      <span>📍 {school.location}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Communities Leaderboard */}
          <TabsContent value="communities" className="mt-6 space-y-3">
            {communityLeaders.map((community) => (
              <Card key={community.id} className="p-4 bg-white border-0 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className={`absolute -top-1 -left-1 w-8 h-8 rounded-full bg-gradient-to-r ${getRankColor(community.rank)} flex items-center justify-center`}>
                      {getRankIcon(community.rank)}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--eco-green)] to-[var(--eco-blue)] flex items-center justify-center text-white text-lg">
                      {community.avatar}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{community.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="font-medium text-[var(--eco-blue)]">{community.points.toLocaleString()} pts</span>
                      <span>{community.members.toLocaleString()} members</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge className="bg-[var(--eco-green)] text-white hover:bg-[var(--eco-green)]">
                      {community.change}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}