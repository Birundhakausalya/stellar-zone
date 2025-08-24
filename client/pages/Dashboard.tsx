import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Star, 
  Trophy, 
  User, 
  Calendar, 
  Target, 
  Award, 
  TrendingUp, 
  BookOpen, 
  Home,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ChatBot from '@/components/ChatBot';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const progressPercentage = Math.min((user.totalScore / 50) * 100, 100); // Assuming 50 is max score
  const streakDays = user.streak;
  const completionRate = user.completedExercises > 0 ? Math.round((user.totalScore / (user.completedExercises * 5)) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">EmoBot Academy</h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/home')}
                className="text-gray-700 hover:text-purple-600"
              >
                <Home className="w-5 h-5 mr-2" />
                Home
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => navigate('/practice')}
                className="text-gray-700 hover:text-purple-600"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Practice
              </Button>
              
              <Button
                variant="outline"
                onClick={handleLogout}
                className="text-gray-700 hover:text-red-600 border-gray-300"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section */}
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl mb-8">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  🎉 Great to see you, {user.name}!
                </h2>
                <p className="text-gray-600 text-lg">
                  Keep up the amazing work learning about emotions and sentiment analysis!
                </p>
              </div>
              <div className="text-8xl">🤖</div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Total Score */}
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-0 shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-2xl font-bold text-green-700">{user.totalScore}</h3>
              <p className="text-green-600 font-medium">Total Score</p>
            </CardContent>
          </Card>

          {/* Exercises Completed */}
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-0 shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="text-2xl font-bold text-blue-700">{user.completedExercises}</h3>
              <p className="text-blue-600 font-medium">Exercises Done</p>
            </CardContent>
          </Card>

          {/* Certificates Earned */}
          <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-0 shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="text-2xl font-bold text-yellow-700">{user.certificates}</h3>
              <p className="text-yellow-600 font-medium">Certificates</p>
            </CardContent>
          </Card>

          {/* Learning Streak */}
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-0 shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🔥</div>
              <h3 className="text-2xl font-bold text-purple-700">{streakDays}</h3>
              <p className="text-purple-600 font-medium">Day Streak</p>
            </CardContent>
          </Card>
        </div>

        {/* Progress and Achievements */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Learning Progress */}
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
                Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Overall Progress</span>
                    <span className="text-gray-600">{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Accuracy Rate</span>
                    <span className="text-gray-600">{completionRate}%</span>
                  </div>
                  <Progress value={completionRate} className="h-3" />
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-700 font-medium text-center">
                  🌟 Keep practicing to improve your emotion detection skills!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800 flex items-center">
                <Award className="w-6 h-6 mr-2 text-yellow-600" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {user.certificates > 0 && (
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Trophy className="w-8 h-8 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-yellow-800">Certificate Earned!</p>
                      <p className="text-yellow-600 text-sm">Perfect score achievement</p>
                    </div>
                  </div>
                )}
                
                {user.streak >= 3 && (
                  <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <p className="font-semibold text-orange-800">On Fire!</p>
                      <p className="text-orange-600 text-sm">{user.streak} day learning streak</p>
                    </div>
                  </div>
                )}
                
                {user.totalScore >= 20 && (
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Star className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="font-semibold text-green-800">Star Learner!</p>
                      <p className="text-green-600 text-sm">Scored over 20 points</p>
                    </div>
                  </div>
                )}
                
                {user.completedExercises === 0 && (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">🚀</div>
                    <p className="text-gray-600">Complete your first exercise to start earning achievements!</p>
                    <Button
                      onClick={() => navigate('/practice')}
                      className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    >
                      Start Practicing
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl text-gray-800 flex items-center">
              <Target className="w-6 h-6 mr-2 text-purple-600" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button
                onClick={() => navigate('/practice')}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Practice Exercises
              </Button>
              
              <Button
                onClick={() => navigate('/home')}
                variant="outline"
                className="border-2 border-green-300 text-green-600 hover:bg-green-50 font-bold py-4"
              >
                <Brain className="w-5 h-5 mr-2" />
                Learn with EmoBot
              </Button>
              
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 font-bold py-4"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Refresh Stats
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Member Since */}
        <div className="mt-8 text-center">
          <Badge className="bg-white/80 text-gray-700 px-4 py-2 text-sm">
            <Calendar className="w-4 h-4 mr-2" />
            Member since {(() => {
              try {
                return user.joinDate instanceof Date
                  ? user.joinDate.toLocaleDateString()
                  : new Date(user.joinDate).toLocaleDateString();
              } catch (error) {
                return 'Recently';
              }
            })()}
          </Badge>
        </div>
      </div>

      {/* AI Chatbot */}
      <ChatBot />
    </div>
  );
};

export default Dashboard;
