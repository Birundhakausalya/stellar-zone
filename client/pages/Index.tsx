import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Heart, Frown, Smile, Meh, Star, Brain, Zap, ArrowRight, User, LogOut, BarChart3 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ChatBot from '@/components/ChatBot';

const SentimentAnalyzer = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const analyzeSentiment = (text) => {
    setIsAnalyzing(true);
    
    // Simple sentiment analysis logic for demo
    const positiveWords = ['happy', 'great', 'amazing', 'wonderful', 'awesome', 'fantastic', 'love', 'excellent', 'perfect', 'brilliant', 'good', 'nice', 'beautiful', 'fun', 'exciting'];
    const negativeWords = ['sad', 'terrible', 'awful', 'horrible', 'hate', 'bad', 'worst', 'angry', 'disappointed', 'boring', 'ugly', 'stupid', 'annoying'];
    
    const words = text.toLowerCase().split(/\W+/);
    let positiveCount = 0;
    let negativeCount = 0;
    
    words.forEach(word => {
      if (positiveWords.includes(word)) positiveCount++;
      if (negativeWords.includes(word)) negativeCount++;
    });
    
    let sentiment, confidence, emoji, color;
    
    if (positiveCount > negativeCount) {
      sentiment = 'Positive';
      confidence = Math.min(90, 60 + (positiveCount - negativeCount) * 10);
      emoji = '😊';
      color = 'text-green-600';
    } else if (negativeCount > positiveCount) {
      sentiment = 'Negative';
      confidence = Math.min(90, 60 + (negativeCount - positiveCount) * 10);
      emoji = '😢';
      color = 'text-red-600';
    } else {
      sentiment = 'Neutral';
      confidence = 50;
      emoji = '😐';
      color = 'text-gray-600';
    }
    
    setTimeout(() => {
      setAnalysis({
        sentiment,
        confidence,
        emoji,
        color,
        positiveCount,
        negativeCount
      });
      setIsAnalyzing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-800">EmoBot Academy</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-6">
                <a href="#story" className="text-gray-700 hover:text-purple-600 font-medium">Story</a>
                <a href="#demo" className="text-gray-700 hover:text-purple-600 font-medium">Try It!</a>
                <Button
                  variant="ghost"
                  onClick={() => navigate('/practice')}
                  className="text-gray-700 hover:text-purple-600 font-medium"
                >
                  Practice
                </Button>
              </div>

              {user && (
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    onClick={() => navigate('/dashboard')}
                    className="text-gray-700 hover:text-purple-600 font-medium flex items-center"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>

                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>Hi, {user.name}!</span>
                  </div>

                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-red-600 border-gray-300"
                    size="sm"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section with Story */}
      <section id="story" className="py-16 px-4 relative">
        {/* Background decoration with AI neural network image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/17486100/pexels-photo-17486100.png"
            alt="AI Neural Network Background"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <div className="relative inline-block">
              <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
                Meet the Emotion Detectives! 🕵️‍♀️
              </h2>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-300 rounded-full opacity-80 animate-bounce"></div>
              <div className="absolute -top-2 -right-6 w-6 h-6 bg-pink-300 rounded-full opacity-80 animate-pulse"></div>
            </div>
            <p className="text-xl text-white/90 mb-8 drop-shadow-md max-w-3xl mx-auto leading-relaxed">
              Join EmoBot and friends on an amazing adventure to discover how computers understand feelings!
            </p>

            {/* Learning image */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/261895/pexels-photo-261895.jpeg"
                  alt="Child learning with books"
                  className="w-64 h-40 object-cover rounded-2xl shadow-2xl border-4 border-white/20"
                />
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  Start Learning! 📚
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Character Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* EmoBot Card */}
            <Card className="bg-gradient-to-br from-purple-50 to-blue-50 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full -translate-y-10 translate-x-10"></div>
              <CardHeader className="text-center relative z-10">
                <div className="relative inline-block">
                  <div className="text-8xl mb-4 filter drop-shadow-lg animate-bounce">🤖</div>
                  <div className="absolute top-0 right-0 w-6 h-6 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <CardTitle className="text-2xl text-purple-700 font-bold">EmoBot</CardTitle>
                <div className="text-sm text-purple-500 font-medium">AI Teacher</div>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-700 leading-relaxed">
                  A super smart robot who can read emotions in text! EmoBot loves helping kids understand how feelings work in words.
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Smart</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Helpful</span>
                </div>
              </CardContent>
            </Card>

            {/* Happy Card */}
            <Card className="bg-gradient-to-br from-green-50 to-yellow-50 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-yellow-300/30 to-green-300/30 rounded-full -translate-y-8 -translate-x-8"></div>
              <CardHeader className="text-center relative z-10">
                <div className="relative inline-block">
                  <div className="text-8xl mb-4 filter drop-shadow-lg animate-bounce">😊</div>
                  <div className="absolute -top-2 -right-2 text-2xl animate-spin">✨</div>
                </div>
                <CardTitle className="text-2xl text-green-700 font-bold">Happy</CardTitle>
                <div className="text-sm text-green-500 font-medium">Positive Emotion</div>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-700 leading-relaxed">
                  The cheerful emotion who loves positive words like "amazing," "wonderful," and "awesome!" She dances when she finds happy words.
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Cheerful</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">Energetic</span>
                </div>
              </CardContent>
            </Card>

            {/* Sad Card */}
            <Card className="bg-gradient-to-br from-red-50 to-pink-50 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-br from-pink-300/30 to-red-300/30 rounded-full translate-y-6 translate-x-6"></div>
              <CardHeader className="text-center relative z-10">
                <div className="relative inline-block">
                  <div className="text-8xl mb-4 filter drop-shadow-lg animate-bounce">😢</div>
                  <div className="absolute -top-1 -left-2 text-xl animate-pulse">💙</div>
                </div>
                <CardTitle className="text-2xl text-red-700 font-bold">Sad</CardTitle>
                <div className="text-sm text-red-500 font-medium">Gentle Emotion</div>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-700 leading-relaxed">
                  A gentle emotion who notices sad words like "terrible," "awful," and "disappointed." She helps us understand when someone needs comfort.
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">Gentle</span>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium">Caring</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Story Section */}
          <Card className="bg-gradient-to-r from-white/95 to-purple-50/95 backdrop-blur-sm border-0 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-200/30 to-orange-200/30 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full translate-y-12 -translate-x-12"></div>

            <CardContent className="p-10 relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <h3 className="text-3xl font-bold text-purple-700 flex items-center">
                    <span className="text-4xl mr-3">📖</span>
                    The Great Emotion Mystery
                    <span className="text-4xl ml-3">🔍</span>
                  </h3>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                </div>
              </div>

              <div className="text-lg text-gray-700 space-y-6 leading-relaxed">
                <div className="relative">
                  <div className="absolute -left-6 top-0 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                  <p className="pl-2">
                    One sunny day, EmoBot received <span className="font-semibold text-purple-600">hundreds of messages</span> from kids around the world! But there was a problem -
                    EmoBot couldn't tell if the kids were happy, sad, or just okay without reading every single word carefully.
                  </p>
                </div>

                <div className="relative bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border-l-4 border-purple-400">
                  <div className="absolute -left-2 top-6 w-4 h-4 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>
                  <p className="pl-2">
                    <span className="text-2xl mr-2">💬</span>
                    "I need to learn <span className="font-bold text-blue-600">Sentiment Analysis</span>!" said EmoBot. "That's a special skill that helps computers understand
                    if text has happy feelings, sad feelings, or neutral feelings."
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute -left-6 top-0 w-4 h-4 bg-gradient-to-r from-pink-400 to-red-400 rounded-full"></div>
                  <p className="pl-2">
                    <span className="text-2xl mr-2">🤝</span>
                    Happy and Sad, the emotion experts, volunteered to teach EmoBot their secrets.
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 text-xl"> And guess what? You can learn too!</span>
                  </p>
                </div>
              </div>

              {/* Call to action with visual element */}
              <div className="mt-8 text-center">
                <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-purple-100 to-pink-100 px-8 py-4 rounded-2xl border-2 border-purple-200">
                  <span className="text-3xl animate-bounce">🚀</span>
                  <span className="text-lg font-semibold text-purple-700">Ready to start your emotion detective journey?</span>
                  <span className="text-3xl animate-bounce" style={{animationDelay: '0.5s'}}>🎯</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Interactive Demo Section */}
      <section id="demo" className="py-20 px-4 bg-white/10 backdrop-blur-sm relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-yellow-300/20 to-orange-300/20 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-blue-300/20 to-purple-300/20 rounded-full animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-br from-pink-300/20 to-red-300/20 rounded-full animate-pulse"></div>
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <div className="relative inline-block">
              <h3 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
                🔬 Try EmoBot's Emotion Detector!
              </h3>
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2 animate-bounce">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-pink-400 rounded-full" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-3 h-3 bg-blue-400 rounded-full" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
            <p className="text-xl text-white/90 drop-shadow-md mb-8">
              Watch the magic happen as EmoBot analyzes emotions in real-time! ✨
            </p>
          </div>

          <Card className="bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-sm border-0 shadow-3xl relative overflow-hidden">
            {/* Card decorative elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-y-12 translate-x-12"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full translate-y-10 -translate-x-10"></div>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Type something and watch EmoBot analyze the emotions! 📝
                  </label>
                  <Textarea
                    placeholder="Try typing: 'I love this amazing game!' or 'This is terrible and boring.'"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="text-lg min-h-24 border-2 border-purple-300 focus:border-purple-500"
                  />
                </div>
                
                <Button
                  onClick={() => analyzeSentiment(inputText)}
                  disabled={!inputText.trim() || isAnalyzing}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 text-lg"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center space-x-2">
                      <Zap className="w-5 h-5 animate-spin" />
                      <span>EmoBot is thinking...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Brain className="w-5 h-5" />
                      <span>Analyze Emotions!</span>
                    </div>
                  )}
                </Button>

                {analysis && (
                  <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-purple-200">
                    <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="text-3xl mr-3">{analysis.emoji}</span>
                      EmoBot's Analysis Results
                    </h4>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Badge className={`text-lg px-4 py-2 ${analysis.color} bg-white`}>
                          Emotion: {analysis.sentiment}
                        </Badge>
                        <p className="mt-2 text-gray-700">
                          Confidence: <span className="font-bold">{analysis.confidence}%</span>
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Smile className="w-5 h-5 text-green-600" />
                          <span>Happy words found: {analysis.positiveCount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Frown className="w-5 h-5 text-red-600" />
                          <span>Sad words found: {analysis.negativeCount}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 bg-white rounded-lg">
                      <p className="text-gray-700 mb-4">
                        <span className="font-semibold">How EmoBot figured it out:</span> I looked for special emotion words!
                        Happy words like "love," "amazing," and "great" make me think positive thoughts.
                        Sad words like "terrible," "awful," and "hate" make me think negative thoughts.
                      </p>
                      <Button
                        onClick={() => navigate('/practice')}
                        className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold"
                      >
                        Practice More with EmoBot! <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Practice Exercises */}
      <section id="exercises" className="py-20 px-4 relative">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/8205342/pexels-photo-8205342.jpeg"
            alt="Children's colorful drawings"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <div className="relative inline-block">
              <h3 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
                🎯 Practice with EmoBot!
              </h3>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 rounded-full"></div>
            </div>
            <p className="text-xl text-white/90 drop-shadow-md mt-6">
              Test your emotion detection skills with fun challenges! 🌟
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Quick Challenge Card */}
            <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-300/30 to-orange-300/30 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl text-orange-700 flex items-center">
                  <div className="relative">
                    <Star className="w-8 h-8 mr-3 text-yellow-500 animate-pulse" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                  </div>
                  Quick Challenge
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  Can you guess the emotion in this sentence? 🤔
                </p>
                <div className="p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl mb-6 border-2 border-yellow-200 relative">
                  <div className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
                  <p className="font-semibold text-gray-800 text-lg">"This pizza is absolutely delicious and amazing!"</p>
                  <div className="absolute -bottom-2 -right-2 text-2xl">🍕</div>
                </div>
                <Button
                  onClick={() => navigate('/practice')}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="flex items-center justify-center">
                    <span className="text-xl mr-2">🚀</span>
                    Start Challenge!
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </span>
                </Button>
              </CardContent>
            </Card>

            {/* Word Detective Card */}
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full translate-y-8 -translate-x-8 group-hover:scale-150 transition-transform duration-500"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl text-purple-700 flex items-center">
                  <div className="relative">
                    <Heart className="w-8 h-8 mr-3 text-pink-500 animate-pulse" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-400 rounded-full animate-ping"></div>
                  </div>
                  Word Detective
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  Find the emotion words in this story: 🔍
                </p>
                <div className="p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl mb-6 border-2 border-purple-200 relative">
                  <div className="absolute -top-2 -left-2 w-6 h-6 bg-purple-400 rounded-full"></div>
                  <p className="font-semibold text-gray-800 text-lg leading-relaxed">"Sarah felt terrible when her ice cream fell, but her friend's kind gesture made her feel wonderful again."</p>
                  <div className="absolute -bottom-2 -right-2 text-2xl">🍦</div>
                </div>
                <Button
                  onClick={() => navigate('/practice')}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="flex items-center justify-center">
                    <span className="text-xl mr-2">🕵️</span>
                    Start Word Hunt!
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-white/20 backdrop-blur-sm">
        <div className="container mx-auto max-w-3xl text-center">
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                Ready to Become an Emotion Expert?
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Join EmoBot Academy to save your progress, earn badges, and unlock advanced lessons!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/login')}
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 text-lg"
                >
                  <Star className="w-5 h-5 mr-2" />
                  Start Your Journey!
                </Button>
                <Button
                  onClick={() => navigate('/practice')}
                  variant="outline"
                  className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 font-bold py-4 px-8 text-lg"
                >
                  Try Practice First
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-sm py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Brain className="w-6 h-6 text-purple-600" />
            <p className="text-gray-700 font-medium">EmoBot Academy - Learning Emotions with AI!</p>
          </div>
          <p className="text-gray-600">
            Keep practicing and you'll become an emotion detection expert just like EmoBot! 🚀
          </p>
        </div>
      </footer>

      {/* AI Chatbot */}
      <ChatBot />
    </div>
  );
};

export default SentimentAnalyzer;
