import { Play, BookOpen, Award, ChevronRight, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

export function EducationScreen() {
  const questProgress = 65;
  
  const quests = [
    {
      id: 1,
      title: "The Plastic Planet Adventure",
      character: "🌍",
      description: "Join Captain Earth in saving the oceans from plastic pollution!",
      progress: 100,
      status: "completed",
      reward: "+200 XP",
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      id: 2,
      title: "Recycling Robot's Mission",
      character: "🤖",
      description: "Help R2-Recycle sort different types of waste materials.",
      progress: 65,
      status: "active",
      reward: "+150 XP",
      gradient: "from-green-400 to-emerald-400"
    },
    {
      id: 3,
      title: "The Compost Kingdom",
      character: "🍂",
      description: "Discover the magic of composting with Princess Leaf!",
      progress: 0,
      status: "locked",
      reward: "+180 XP",
      gradient: "from-amber-400 to-orange-400"
    }
  ];

  const dailyLessons = [
    {
      title: "Microplastics Facts",
      icon: "🔬",
      duration: "3 min",
      completed: true
    },
    {
      title: "Sorting Made Easy",
      icon: "♻️",
      duration: "5 min",
      completed: true
    },
    {
      title: "Ocean Conservation",
      icon: "🌊",
      duration: "4 min",
      completed: false
    }
  ];

  return (
    <div className="flex flex-col gap-6 p-4 pb-20 min-h-screen bg-[var(--eco-white)]">
      {/* Header */}
      <div className="flex items-center justify-between pt-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Learn & Explore</h1>
          <p className="text-sm text-gray-600">Level up your eco knowledge! 🌱</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-semibold text-gray-800">1,240</span>
          </div>
          <p className="text-xs text-gray-600">XP Points</p>
        </div>
      </div>

      {/* Overall Progress */}
      <Card className="p-6 bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] border-0 rounded-3xl shadow-lg text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Eco Guardian Journey</h2>
            <p className="text-sm opacity-90">You're {questProgress}% there!</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-2xl">🏆</span>
          </div>
        </div>
        <Progress value={questProgress} className="h-3 bg-white/20 mb-2" />
        <div className="flex justify-between text-sm opacity-90">
          <span>Eco Newbie</span>
          <span>Guardian Level</span>
        </div>
      </Card>

      {/* Story Quests */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Story Quests</h2>
        <div className="space-y-4">
          {quests.map((quest) => (
            <Card key={quest.id} className="p-0 bg-white border-0 rounded-3xl shadow-lg overflow-hidden">
              <div className={`bg-gradient-to-r ${quest.gradient} p-1`}>
                <div className="bg-white rounded-3xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-2xl">
                      {quest.character}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-800 text-sm">{quest.title}</h3>
                        {quest.status === 'completed' && (
                          <Badge className="bg-[var(--eco-green)] text-white hover:bg-[var(--eco-green)]">
                            <Award className="w-3 h-3 mr-1" />
                            Done
                          </Badge>
                        )}
                        {quest.status === 'active' && (
                          <Badge className="bg-[var(--eco-orange)] text-white hover:bg-[var(--eco-orange)]">
                            Active
                          </Badge>
                        )}
                        {quest.status === 'locked' && (
                          <Badge variant="secondary">
                            Locked
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{quest.description}</p>
                      
                      {quest.status !== 'locked' && (
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{quest.progress}%</span>
                          </div>
                          <Progress value={quest.progress} className="h-2" />
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[var(--eco-blue)] font-medium">{quest.reward}</span>
                        <Button 
                          size="sm" 
                          className={`rounded-full ${
                            quest.status === 'locked' 
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                              : 'bg-gradient-to-r from-[var(--eco-green)] to-[var(--eco-blue)] text-white hover:scale-105'
                          }`}
                          disabled={quest.status === 'locked'}
                        >
                          {quest.status === 'completed' ? (
                            <Award className="w-4 h-4" />
                          ) : quest.status === 'active' ? (
                            <>
                              <Play className="w-3 h-3 mr-1" />
                              Continue
                            </>
                          ) : (
                            'Locked'
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Daily Lessons */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Today's Lessons</h2>
        <div className="grid gap-3">
          {dailyLessons.map((lesson, index) => (
            <Card key={index} className="p-4 bg-white border-0 rounded-2xl shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--eco-yellow)] flex items-center justify-center text-lg">
                  {lesson.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 text-sm">{lesson.title}</h3>
                  <p className="text-xs text-gray-600">{lesson.duration} read</p>
                </div>
                <div className="flex items-center gap-2">
                  {lesson.completed && (
                    <div className="w-6 h-6 rounded-full bg-[var(--eco-green)] flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Fun Facts */}
      <Card className="p-6 bg-gradient-to-r from-[var(--eco-yellow)] to-yellow-200 border-0 rounded-3xl shadow-lg">
        <div className="flex items-start gap-4">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Did You Know?</h3>
            <p className="text-sm text-gray-700">
              It takes about 450 years for a plastic bottle to decompose in nature! 
              But when recycled, it can become a new product in just weeks! ♻️
            </p>
            <Button size="sm" variant="ghost" className="mt-2 text-[var(--eco-blue)] hover:bg-white/50 rounded-full">
              <BookOpen className="w-3 h-3 mr-1" />
              Read More
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}