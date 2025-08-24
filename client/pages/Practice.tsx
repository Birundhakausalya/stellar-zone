import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, Star, Trophy, CheckCircle, XCircle, ArrowLeft, ArrowRight, Home, User, LogOut, BarChart3, Clock, Timer, Zap, Target, Lightbulb, Puzzle, Sparkles, Flame, Crown, Rocket, Shield, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Certificate from '@/components/Certificate';
import ChatBot from '@/components/ChatBot';

const Practice = () => {
  const navigate = useNavigate();
  const { user, logout, updateUserProgress, addCertificate } = useAuth();
  const [currentExercise, setCurrentExercise] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [exercisePool, setExercisePool] = useState([]);
  const [hasUpdatedProgress, setHasUpdatedProgress] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [totalTime] = useState(30); // 30 seconds per question - Constant for progress calculation

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get exercise type styling and icon
  const getExerciseTypeInfo = (exerciseType) => {
    const typeMap = {
      'emotion-guess': {
        icon: Brain,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        difficulty: '⭐',
        label: 'Emotion Detective'
      },
      'word-hunt': {
        icon: Target,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        difficulty: '⭐',
        label: 'Word Hunter'
      },
      'technical-intermediate': {
        icon: Puzzle,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        difficulty: '⭐⭐',
        label: 'Technical Analysis'
      },
      'technical-advanced': {
        icon: Zap,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        difficulty: '⭐⭐⭐',
        label: 'Advanced Tech'
      },
      'scenario-based': {
        icon: Lightbulb,
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        difficulty: '⭐⭐⭐',
        label: 'Scenario Expert'
      },
      'professional': {
        icon: Shield,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50',
        borderColor: 'border-indigo-200',
        difficulty: '⭐⭐',
        label: 'Business Pro'
      },
      'creative': {
        icon: Sparkles,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200',
        difficulty: '⭐⭐',
        label: 'Creative Mind'
      },
      'master-level': {
        icon: Crown,
        color: 'text-yellow-700',
        bgColor: 'bg-gradient-to-r from-yellow-50 to-orange-50',
        borderColor: 'border-yellow-300',
        difficulty: '⭐⭐⭐⭐',
        label: 'Master Challenge'
      },
      'daily-life': {
        icon: Star,
        color: 'text-pink-600',
        bgColor: 'bg-pink-50',
        borderColor: 'border-pink-200',
        difficulty: '⭐⭐',
        label: 'Daily Life'
      },
      'social': {
        icon: Award,
        color: 'text-teal-600',
        bgColor: 'bg-teal-50',
        borderColor: 'border-teal-200',
        difficulty: '⭐⭐',
        label: 'Social Expert'
      }
    };

    return typeMap[exerciseType] || typeMap['emotion-guess'];
  };

  // All available exercises
  const allExercises = [
    {
      id: 1,
      type: 'emotion-guess',
      title: 'Emotion Detective',
      text: "I absolutely love this incredible chocolate cake! It's the best dessert ever!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Great job! Words like 'absolutely love', 'incredible', and 'best ever' are super positive emotions!"
    },
    {
      id: 2,
      type: 'emotion-guess',
      title: 'Feeling Finder',
      text: "This movie is so boring and terrible. I hate wasting my time on it.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Correct! Words like 'boring', 'terrible', and 'hate' show strong negative feelings."
    },
    {
      id: 3,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The weather is okay today. It's not too hot or cold.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Exactly right! Words like 'okay' and 'not too' show neutral, middle-ground feelings."
    },
    {
      id: 4,
      type: 'emotion-guess',
      title: 'Happy Hunter',
      text: "My puppy is so cute and playful! He makes me smile every day.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Perfect! 'Cute', 'playful', and 'smile' are all happy, positive emotion words!"
    },
    {
      id: 5,
      type: 'emotion-guess',
      title: 'Sad Spotter',
      text: "I'm really disappointed that my friend canceled our plans. This day is awful.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Well done! 'Disappointed' and 'awful' clearly show negative emotions."
    },
    // Additional Word Detective exercises
    {
      id: 6,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "Sarah felt fantastic when she received the wonderful news about her amazing achievement!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Great detective work! 'Fantastic', 'wonderful', and 'amazing' are all super positive emotion words!"
    },
    {
      id: 7,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "I'm devastated that my bike broke down. This is the worst day ever!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Excellent! 'Devastated' and 'worst ever' clearly show very negative emotions."
    },
    {
      id: 8,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The book was fine. It had some interesting parts but nothing special.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Perfect! Words like 'fine' and 'nothing special' show neutral, middle feelings."
    },
    {
      id: 9,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "Mom's delicious cookies made everyone smile with joy and happiness!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Wonderful! 'Delicious', 'smile', 'joy', and 'happiness' are all positive emotion words!"
    },
    {
      id: 10,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "Tom was furious and upset when he heard the horrible news.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Great job! 'Furious', 'upset', and 'horrible' all show strong negative emotions."
    },
    {
      id: 11,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The meeting went normally. We discussed the usual topics and made standard decisions.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Correct! 'Normally', 'usual', and 'standard' show neutral, everyday feelings."
    },
    {
      id: 12,
      type: 'emotion-guess',
      title: 'Emotion Expert',
      text: "This video game is absolutely brilliant! I'm having so much fun playing it.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Amazing! 'Absolutely brilliant' and 'so much fun' show very positive emotions!"
    },
    {
      id: 13,
      type: 'emotion-guess',
      title: 'Feeling Detective',
      text: "I'm frustrated and annoyed that the internet is so slow today.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Well done! 'Frustrated' and 'annoyed' clearly show negative emotions."
    },
    // Additional exercises for 15-question pool
    {
      id: 14,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The presentation was average and nothing stood out as particularly interesting.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Good! 'Average' and 'nothing stood out' show neutral, indifferent feelings."
    },
    {
      id: 15,
      type: 'emotion-guess',
      title: 'Emotion Master',
      text: "This is the most incredible surprise! I'm thrilled and overjoyed!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Excellent! 'Incredible', 'thrilled', and 'overjoyed' are all very positive emotions!"
    },
    {
      id: 16,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "I'm heartbroken and devastated by the disappointing news.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Perfect! 'Heartbroken', 'devastated', and 'disappointing' all show deep negative emotions."
    },
    {
      id: 17,
      type: 'emotion-guess',
      title: 'Happy Finder',
      text: "The sunny weather makes me feel energetic and cheerful!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Great! 'Energetic' and 'cheerful' are positive emotion words that show happiness!"
    },
    {
      id: 18,
      type: 'emotion-guess',
      title: 'Sad Detector',
      text: "I feel lonely and miserable after my best friend moved away.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Correct! 'Lonely' and 'miserable' clearly express sad, negative emotions."
    },
    {
      id: 19,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The book was neither good nor bad, just acceptable for passing time.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Right! 'Neither good nor bad' and 'acceptable' show neutral, middle-ground feelings."
    },
    {
      id: 20,
      type: 'emotion-guess',
      title: 'Emotion Expert',
      text: "I'm absolutely furious and outraged by this unfair treatment!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Well done! 'Furious', 'outraged', and 'unfair' all show intense negative emotions."
    },
    {
      id: 21,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "She was ecstatic and thrilled when she won the scholarship!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Excellent! 'Ecstatic' and 'thrilled' are very strong positive emotion words!"
    },
    {
      id: 22,
      type: 'emotion-guess',
      title: 'Feeling Analyst',
      text: "The report was satisfactory and met the basic requirements.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Good! 'Satisfactory' and 'basic requirements' show neutral, adequate feelings."
    },
    {
      id: 23,
      type: 'emotion-guess',
      title: 'Mood Detector',
      text: "I'm worried and anxious about tomorrow's important exam.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Correct! 'Worried' and 'anxious' express negative, stressful emotions."
    },
    {
      id: 24,
      type: 'word-hunt',
      title: 'Word Detective',
      text: "The concert was absolutely spectacular and breathtaking!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Amazing! 'Spectacular' and 'breathtaking' are extremely positive emotion words!"
    },
    {
      id: 25,
      type: 'emotion-guess',
      title: 'Emotion Scanner',
      text: "The weather today is just normal, nothing special about it.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Perfect! 'Normal' and 'nothing special' clearly indicate neutral feelings."
    },
    // ADVANCED TECHNICAL QUESTIONS
    {
      id: 26,
      type: 'technical-advanced',
      title: 'Context Expert',
      text: "Despite the rain, I'm having a great time at the outdoor concert!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Advanced! 'Despite' creates contrast, but 'great time' overrides the negative context, making it positive!"
    },
    {
      id: 27,
      type: 'technical-advanced',
      title: 'Sarcasm Detective',
      text: "Oh wonderful, another Monday morning meeting. Just what I needed.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Tricky! 'Wonderful' seems positive, but the context and 'Oh' + 'Just what I needed' indicates sarcasm = negative!"
    },
    {
      id: 28,
      type: 'word-hunt',
      title: 'Intensity Analyzer',
      text: "I'm absolutely ecstatic about this phenomenal breakthrough!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Excellent! 'Absolutely', 'ecstatic', and 'phenomenal' show VERY intense positive emotions!"
    },
    {
      id: 29,
      type: 'technical-intermediate',
      title: 'Mixed Emotion Detective',
      text: "I'm proud of my achievement, but worried about the responsibility it brings.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Great analysis! 'Proud' is positive, 'worried' is negative - mixed emotions = neutral overall!"
    },
    {
      id: 30,
      type: 'emotion-guess',
      title: 'Energy Level Reader',
      text: "I'm pumped up and ready to conquer this challenge!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Perfect! 'Pumped up' and 'conquer' show high-energy positive emotions!"
    },
    // CONTEXTUAL SCENARIOS
    {
      id: 31,
      type: 'scenario-based',
      title: 'Social Media Expert',
      text: "Just got my test results back... not what I was hoping for 😔",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Smart! 'Not what I was hoping for' + sad emoji clearly indicates disappointment = negative!"
    },
    {
      id: 32,
      type: 'scenario-based',
      title: 'Review Analyzer',
      text: "The product works as expected. Does the job. Nothing more, nothing less.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Good eye! 'As expected' and 'nothing more, nothing less' shows neutral, matter-of-fact sentiment!"
    },
    {
      id: 33,
      type: 'technical-advanced',
      title: 'Emotional Intensity Scale',
      text: "I'm utterly devastated and completely heartbroken by this news.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Excellent! 'Utterly', 'completely', 'devastated', 'heartbroken' = EXTREMELY negative emotions!"
    },
    {
      id: 34,
      type: 'word-hunt',
      title: 'Hidden Emotion Finder',
      text: "The sunset was breathtaking, filling my heart with pure joy and wonder.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Beautiful! 'Breathtaking', 'pure joy', and 'wonder' are poetic positive emotions!"
    },
    {
      id: 35,
      type: 'technical-intermediate',
      title: 'Comparison Expert',
      text: "This version is better than the previous one, though still not perfect.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Good thinking! 'Better' is positive, but 'not perfect' balances it out = neutral overall!"
    },
    // PROFESSIONAL CONTEXTS
    {
      id: 36,
      type: 'professional',
      title: 'Business Communication',
      text: "We appreciate your feedback and will consider it for future improvements.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Professional! 'Appreciate' is positive, but 'will consider' is diplomatic = neutral business tone!"
    },
    {
      id: 37,
      type: 'professional',
      title: 'Customer Service Expert',
      text: "I'm thrilled with the exceptional service and outstanding support team!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Excellent! 'Thrilled', 'exceptional', and 'outstanding' show very positive customer satisfaction!"
    },
    {
      id: 38,
      type: 'emotion-guess',
      title: 'Frustration Detector',
      text: "This is so annoying! Nothing works the way it's supposed to!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Right on! 'Annoying' and 'nothing works' express clear frustration = negative!"
    },
    // CREATIVE AND ARTISTIC
    {
      id: 39,
      type: 'creative',
      title: 'Art Critic Mode',
      text: "This masterpiece evokes profound emotions and captures the essence of human experience.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Artistic! 'Masterpiece', 'profound', and 'captures essence' show appreciation = positive!"
    },
    {
      id: 40,
      type: 'creative',
      title: 'Music Review Expert',
      text: "The melody was haunting and melancholic, leaving me feeling empty inside.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Deep analysis! 'Haunting', 'melancholic', and 'empty inside' describe sad emotions!"
    },
    // EVERYDAY SITUATIONS
    {
      id: 41,
      type: 'daily-life',
      title: 'Morning Mood',
      text: "Ugh, I overslept again and missed my alarm. Today is going to be rough.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Relatable! 'Ugh', 'missed alarm', and 'rough day' clearly show negative morning feelings!"
    },
    {
      id: 42,
      type: 'daily-life',
      title: 'Food Experience',
      text: "This homemade pizza brings back such warm, wonderful childhood memories!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Heartwarming! 'Warm', 'wonderful memories' connect food to positive nostalgia!"
    },
    {
      id: 43,
      type: 'technical-advanced',
      title: 'Irony Detector',
      text: "Great! My phone dies right when I need GPS the most. Perfect timing.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Clever! 'Great' and 'Perfect' are ironic here - the context shows frustration = negative!"
    },
    // SOCIAL INTERACTIONS
    {
      id: 44,
      type: 'social',
      title: 'Friendship Analyzer',
      text: "My best friend surprised me with tickets to my favorite band! I'm over the moon!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Wonderful! 'Surprised', 'favorite', and 'over the moon' show pure joy and excitement!"
    },
    {
      id: 45,
      type: 'social',
      title: 'Conflict Resolution',
      text: "We had a disagreement, but we talked it through and understand each other better now.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Mature! Despite 'disagreement', 'talked through' and 'understand better' show positive resolution!"
    },
    // ACADEMIC CONTEXTS
    {
      id: 46,
      type: 'academic',
      title: 'Study Session Expert',
      text: "This subject is challenging, but I'm determined to master it through hard work.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Motivational! 'Challenging' acknowledges difficulty, but 'determined' and 'master it' show positive attitude!"
    },
    {
      id: 47,
      type: 'academic',
      title: 'Test Results Analyst',
      text: "I studied for hours but still failed the exam. I feel defeated and discouraged.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Empathetic! 'Failed', 'defeated', and 'discouraged' clearly express negative academic emotions!"
    },
    // WEATHER AND ENVIRONMENT
    {
      id: 48,
      type: 'environmental',
      title: 'Nature Connection',
      text: "The fresh morning air and singing birds make me feel alive and grateful.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Beautiful! 'Fresh', 'singing birds', 'alive', and 'grateful' connect nature to positive feelings!"
    },
    {
      id: 49,
      type: 'environmental',
      title: 'Storm Watcher',
      text: "The storm is fierce and frightening, but there's something awe-inspiring about its power.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Complex! 'Fierce' and 'frightening' are negative, but 'awe-inspiring' is positive = neutral balance!"
    },
    // TECHNOLOGY AND GAMING
    {
      id: 50,
      type: 'tech-gaming',
      title: 'Gamer Emotion',
      text: "Finally beat that impossible boss after 50 tries! I'm victorious and exhausted!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Epic win! 'Finally beat', 'victorious' overcome the struggle - triumph = positive!"
    },
    {
      id: 51,
      type: 'tech-gaming',
      title: 'App Review Expert',
      text: "The app crashes constantly and the interface is confusing. Waste of money.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Tech frustration! 'Crashes', 'confusing', and 'waste of money' show clear dissatisfaction!"
    },
    // SPORTS AND COMPETITION
    {
      id: 52,
      type: 'sports',
      title: 'Athletic Performance',
      text: "I trained hard all season and finally achieved my personal best! Dreams do come true!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Inspiring! 'Personal best', 'dreams come true' express achievement and joy!"
    },
    {
      id: 53,
      type: 'sports',
      title: 'Competition Analysis',
      text: "We lost the championship by one point. So close, yet so far from our goal.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Heartbreaking! 'Lost', 'so close yet so far' expresses disappointment and regret!"
    },
    // FAMILY AND RELATIONSHIPS
    {
      id: 54,
      type: 'family',
      title: 'Family Moment',
      text: "Grandma's hugs always make everything better. Her love is unconditional and comforting.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Heartwarming! 'Make everything better', 'unconditional love', 'comforting' show deep positive emotions!"
    },
    {
      id: 55,
      type: 'family',
      title: 'Growing Up',
      text: "Moving away from home is bittersweet - excited for independence but missing family.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Mature insight! 'Bittersweet' literally means mixed emotions - 'excited' + 'missing' = neutral!"
    },
    // HEALTH AND WELLNESS
    {
      id: 56,
      type: 'wellness',
      title: 'Recovery Journey',
      text: "After weeks of being sick, I finally feel energetic and healthy again!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Uplifting! 'Finally feel', 'energetic', and 'healthy again' show relief and renewed positivity!"
    },
    {
      id: 57,
      type: 'wellness',
      title: 'Stress Monitor',
      text: "The constant pressure and deadlines are overwhelming. I need a break badly.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Concerning! 'Constant pressure', 'overwhelming', 'need break badly' indicate stress and burnout!"
    },
    // TRAVEL AND ADVENTURE
    {
      id: 58,
      type: 'travel',
      title: 'Adventure Seeker',
      text: "Exploring this ancient castle fills me with wonder and curiosity about history!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Adventurous! 'Wonder', 'curiosity', and excitement about exploration show positive discovery!"
    },
    {
      id: 59,
      type: 'travel',
      title: 'Journey Reflection',
      text: "The flight was delayed for 6 hours. Tired, frustrated, but the destination will be worth it.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Balanced! 'Tired, frustrated' are negative, but 'worth it' shows hope = neutral overall!"
    },
    // CAREER AND AMBITION
    {
      id: 60,
      type: 'career',
      title: 'Professional Growth',
      text: "I got promoted after years of dedication! This achievement validates all my hard work!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Triumphant! 'Promoted', 'achievement', and 'validates hard work' show career satisfaction!"
    },
    {
      id: 61,
      type: 'career',
      title: 'Job Search Reality',
      text: "Another rejection email. The job market is tough, but I won't give up hope.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Resilient! 'Rejection' and 'tough' are negative, but 'won't give up hope' balances it = neutral!"
    },
    // SEASONAL AND HOLIDAY
    {
      id: 62,
      type: 'seasonal',
      title: 'Holiday Spirit',
      text: "The twinkling lights and festive decorations fill the air with magic and joy!",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Festive! 'Twinkling', 'festive', 'magic', and 'joy' capture holiday wonder and happiness!"
    },
    {
      id: 63,
      type: 'seasonal',
      title: 'Winter Blues',
      text: "The dark, cold days make me feel gloomy and isolated. I miss the sunshine.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 1,
      explanation: "Seasonal! 'Dark', 'gloomy', 'isolated', and 'miss sunshine' show seasonal affective feelings!"
    },
    // SURPRISE ADVANCED LEVEL
    {
      id: 64,
      type: 'master-level',
      title: 'Emotion Master Challenge',
      text: "While the presentation had minor flaws, the overall execution was commendable and exceeded expectations.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 0,
      explanation: "Master level! 'Minor flaws' is negative, but 'commendable' and 'exceeded expectations' dominate = positive!"
    },
    {
      id: 65,
      type: 'master-level',
      title: 'Linguistic Complexity',
      text: "The bittersweet nostalgia of childhood memories evokes a melancholy yet cherished feeling.",
      options: ['😊 Positive', '😢 Negative', '😐 Neutral'],
      correct: 2,
      explanation: "Complex! 'Bittersweet', 'melancholy' suggest sadness, but 'cherished' adds warmth = neutral complexity!"
    }
  ];

  // Shuffle and select 15 exercises for this session with progressive difficulty
  useEffect(() => {
    const shuffleArray = (array) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    // Categorize exercises by difficulty/type
    const beginnerTypes = ['emotion-guess', 'word-hunt'];
    const intermediateTypes = ['technical-intermediate', 'daily-life', 'social', 'environmental', 'family'];
    const advancedTypes = ['technical-advanced', 'scenario-based', 'professional', 'creative', 'academic', 'master-level'];

    const beginnerExercises = allExercises.filter(ex => beginnerTypes.includes(ex.type));
    const intermediateExercises = allExercises.filter(ex => intermediateTypes.includes(ex.type));
    const advancedExercises = allExercises.filter(ex => advancedTypes.includes(ex.type));

    // Progressive difficulty: 6 beginner, 6 intermediate, 3 advanced
    const selectedBeginners = shuffleArray(beginnerExercises).slice(0, 6);
    const selectedIntermediate = shuffleArray(intermediateExercises).slice(0, 6);
    const selectedAdvanced = shuffleArray(advancedExercises).slice(0, 3);

    // Combine and randomize order (but maintain some structure)
    const orderedExercises = [
      ...selectedBeginners.slice(0, 3),
      ...selectedIntermediate.slice(0, 3),
      ...selectedBeginners.slice(3, 6),
      ...selectedIntermediate.slice(3, 6),
      ...selectedAdvanced
    ];

    setExercisePool(orderedExercises);
  }, []);

  const exercises = exercisePool;

  const handleTimeUp = () => {
    // Auto-select no answer when time runs out
    setSelectedAnswer(-1); // -1 indicates time out
    setShowResult(true);
    setIsTimerRunning(false);

    // Mark as incorrect since time ran out
    setCompletedExercises([...completedExercises, { id: exercises[currentExercise].id, correct: false, timedOut: true }]);
  };

  const handleAnswer = (answerIndex) => {
    setIsTimerRunning(false); // Stop timer when answer is selected
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === exercises[currentExercise].correct) {
      setScore(score + 1);
      setCompletedExercises([...completedExercises, { id: exercises[currentExercise].id, correct: true }]);
    } else {
      setCompletedExercises([...completedExercises, { id: exercises[currentExercise].id, correct: false }]);
    }
  };

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(totalTime);
      setIsTimerRunning(true);
    }
  };

  const resetQuiz = () => {
    setCurrentExercise(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setCompletedExercises([]);
    setHasUpdatedProgress(false);
    setTimeLeft(totalTime);
    setIsTimerRunning(false);

    // Reshuffle exercises for a new experience with progressive difficulty
    const shuffleArray = (array) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    // Categorize exercises by difficulty/type
    const beginnerTypes = ['emotion-guess', 'word-hunt'];
    const intermediateTypes = ['technical-intermediate', 'daily-life', 'social', 'environmental', 'family'];
    const advancedTypes = ['technical-advanced', 'scenario-based', 'professional', 'creative', 'academic', 'master-level'];

    const beginnerExercises = allExercises.filter(ex => beginnerTypes.includes(ex.type));
    const intermediateExercises = allExercises.filter(ex => intermediateTypes.includes(ex.type));
    const advancedExercises = allExercises.filter(ex => advancedTypes.includes(ex.type));

    // Progressive difficulty: 6 beginner, 6 intermediate, 3 advanced
    const selectedBeginners = shuffleArray(beginnerExercises).slice(0, 6);
    const selectedIntermediate = shuffleArray(intermediateExercises).slice(0, 6);
    const selectedAdvanced = shuffleArray(advancedExercises).slice(0, 3);

    // Combine and randomize order (but maintain some structure)
    const orderedExercises = [
      ...selectedBeginners.slice(0, 3),
      ...selectedIntermediate.slice(0, 3),
      ...selectedBeginners.slice(3, 6),
      ...selectedIntermediate.slice(3, 6),
      ...selectedAdvanced
    ];

    setExercisePool(orderedExercises);
  };

  const progress = exercises.length > 0 ? ((currentExercise + 1) / exercises.length) * 100 : 0;
  const isCorrect = exercises.length > 0 && selectedAnswer === exercises[currentExercise].correct;
  const isComplete = exercises.length > 0 && currentExercise === exercises.length - 1 && showResult;

  // Timer functionality
  useEffect(() => {
    let interval = null;

    if (isTimerRunning && timeLeft > 0 && !showResult) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            // Time's up - auto advance to next question
            handleTimeUp();
            return totalTime;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else if (!isTimerRunning || showResult) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, showResult]);

  // Start timer when exercise loads
  useEffect(() => {
    if (exercises.length > 0 && !showResult) {
      setTimeLeft(totalTime);
      setIsTimerRunning(true);
    }
  }, [currentExercise, exercises.length, showResult]);

  // Update user progress when quiz is completed
  useEffect(() => {
    if (user && isComplete && !hasUpdatedProgress) {
      updateUserProgress(score, exercises.length);
      if (score === exercises.length) {
        addCertificate();
      }
      setHasUpdatedProgress(true);
    }
  }, [user, isComplete, score, exercises.length, hasUpdatedProgress, updateUserProgress, addCertificate]);

  // Show loading while exercises are being prepared
  if (exercises.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 flex items-center justify-center">
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🤖</div>
            <h2 className="text-2xl font-bold text-purple-700 mb-4">
              EmoBot is preparing your exercises...
            </h2>
            <div className="w-8 h-8 mx-auto border-4 border-purple-300 border-t-purple-600 rounded-full animate-spin"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-700 hover:text-purple-600"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Button>
            
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-800">Practice Zone</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-gray-700">{score}/{exercises.length}</span>
              </div>

              {user && (
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    onClick={() => navigate('/dashboard')}
                    size="sm"
                    className="text-gray-700 hover:text-purple-600 font-medium"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>

                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>{user.name}</span>
                  </div>

                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    size="sm"
                    className="text-gray-700 hover:text-red-600 border-gray-300"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {!isComplete ? (
          <>
            {/* Progress Bar */}
            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl mb-8">
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    Exercise {currentExercise + 1} of {exercises.length}
                  </span>
                  <span className="text-sm font-medium text-gray-600">
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <Progress value={progress} className="h-3" />
              </CardContent>
            </Card>

            {/* Current Exercise */}
            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Brain className="w-8 h-8 text-purple-600" />
                  <CardTitle className="text-2xl text-purple-700">
                    {exercises[currentExercise].title}
                  </CardTitle>
                </div>

                {/* Timer Display */}
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                    timeLeft <= 10 ? 'bg-red-100 text-red-700' :
                    timeLeft <= 20 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    <Timer className={`w-5 h-5 ${timeLeft <= 10 ? 'animate-pulse' : ''}`} />
                    <span className="font-bold text-lg">{timeLeft}s</span>
                  </div>

                  {/* Visual Progress Ring */}
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-gray-300"
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="transparent"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={timeLeft <= 10 ? 'text-red-500' : timeLeft <= 20 ? 'text-yellow-500' : 'text-green-500'}
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="transparent"
                        strokeDasharray={`${(timeLeft / totalTime) * 100}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Clock className={`w-4 h-4 ${timeLeft <= 10 ? 'text-red-500' : timeLeft <= 20 ? 'text-yellow-500' : 'text-green-500'}`} />
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">
                    What emotion do you detect in this text?
                  </h3>
                  
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-purple-200 mb-6">
                    <p className="text-lg font-medium text-gray-800 leading-relaxed">
                      "{exercises[currentExercise].text}"
                    </p>
                  </div>
                </div>

                {!showResult ? (
                  <div className="grid gap-4">
                    {exercises[currentExercise].options.map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        onClick={() => handleAnswer(index)}
                        className="p-6 text-lg font-medium hover:bg-purple-50 hover:border-purple-300 transition-all duration-200"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className={`p-6 rounded-xl border-2 ${
                      isCorrect 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-center space-x-3 mb-4">
                        {isCorrect ? (
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        ) : (
                          <XCircle className="w-8 h-8 text-red-600" />
                        )}
                        <h4 className={`text-xl font-bold ${
                          isCorrect ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {isCorrect ? 'Fantastic! 🎉' :
                           selectedAnswer === -1 ? 'Time\'s up! ⏰' :
                           'Not quite right! 💭'}
                        </h4>
                      </div>
                      
                      <p className="text-gray-700 mb-4">
                        {selectedAnswer === -1
                          ? "Time ran out! Don't worry, keep practicing to get faster at recognizing emotions. " + exercises[currentExercise].explanation
                          : exercises[currentExercise].explanation
                        }
                      </p>
                      
                      <Badge className={`${
                        isCorrect ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      } px-3 py-1`}>
                        Correct answer: {exercises[currentExercise].options[exercises[currentExercise].correct]}
                      </Badge>
                    </div>

                    <div className="flex justify-center">
                      {currentExercise < exercises.length - 1 ? (
                        <Button
                          onClick={nextExercise}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 text-lg"
                        >
                          Next Challenge <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          onClick={nextExercise}
                          className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-8 text-lg"
                        >
                          See Results <Trophy className="w-5 h-5 ml-2" />
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        ) : (
          /* Results Screen */
          <div className="space-y-6">
            {/* Show certificate only for perfect scores */}
            {score === exercises.length ? (
              <div className="space-y-6">
                <Certificate
                  studentName={user?.name || "Emotion Detective"}
                  score={score}
                  totalQuestions={exercises.length}
                  completionDate={new Date()}
                  onDownload={() => console.log('Certificate downloaded!')}
                  onShare={() => console.log('Certificate shared!')}
                />

                <div className="text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Perfect Score! You're an Emotion Expert!
                  </h2>
                  <p className="text-xl text-white/90">
                    Congratulations! You've earned a certificate for your outstanding performance!
                  </p>
                </div>
              </div>
            ) : (
              /* Regular Results Screen */
              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-6">
                    {score >= exercises.length * 0.8 ? '🌟' : score >= exercises.length * 0.6 ? '🎯' : '💪'}
                  </div>

                  <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    {score >= exercises.length * 0.8
                      ? 'Great Job! You\'re Learning Fast!'
                      : score >= exercises.length * 0.6
                        ? 'Good Work! Keep Practicing!'
                        : 'Nice Try! Practice Makes Perfect!'}
                  </h2>

                  <div className="text-6xl font-bold text-gray-800 mb-2">
                    {score}/{exercises.length}
                  </div>
                  <p className="text-xl text-gray-600 mb-8">
                    You got {Math.round((score / exercises.length) * 100)}% correct!
                  </p>

                  {score < exercises.length && (
                    <div className="p-4 bg-blue-50 rounded-lg mb-6">
                      <p className="text-blue-700 font-medium">
                        💡 Get all questions right to earn a beautiful certificate!
                      </p>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl text-green-600 mb-2">✅</div>
                      <div className="text-lg font-bold text-green-700">{score} Correct</div>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <div className="text-3xl text-red-600 mb-2">❌</div>
                      <div className="text-lg font-bold text-red-700">{exercises.length - score} Incorrect</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={resetQuiz}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 text-lg"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Try Again
              </Button>

              <Button
                onClick={() => navigate('/home')}
                variant="outline"
                className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 font-bold py-3 px-8 text-lg"
              >
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Button>

              <Button
                onClick={() => navigate('/dashboard')}
                variant="outline"
                className="border-2 border-blue-300 text-blue-600 hover:bg-blue-50 font-bold py-3 px-8 text-lg"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                View Progress
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* AI Chatbot */}
      <ChatBot />
    </div>
  );
};

export default Practice;
