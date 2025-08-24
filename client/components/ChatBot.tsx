import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Send, X, Bot, User, Heart, HelpCircle, Lightbulb, Star } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion';
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! I'm EmoBot, your friendly sentiment analysis teacher! 🤖 I'm here to help you understand emotions in text. What would you like to learn today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickSuggestions = [
    "What is sentiment analysis?",
    "How do you detect emotions in text?",
    "Give me some examples",
    "What are positive words?",
    "How can I practice more?",
    "Explain happy vs sad words"
  ];

  const getResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('what is sentiment analysis') || input.includes('sentiment analysis')) {
      return "Sentiment analysis is like being a detective for emotions! 🕵️‍♀️ It's a way computers can read text and figure out if the person writing it feels happy, sad, angry, or neutral. Just like how you can tell if your friend is excited or upset when they talk to you!";
    }
    
    if (input.includes('how do you detect') || input.includes('how does it work')) {
      return "Great question! 🎯 I look for special emotion words in sentences. Happy words like 'amazing,' 'love,' and 'wonderful' tell me someone feels good. Sad words like 'terrible,' 'hate,' and 'awful' tell me someone feels bad. It's like counting happy and sad words to see which feeling wins!";
    }
    
    if (input.includes('example') || input.includes('show me')) {
      return "Sure! Here are some examples: 😊\n\n• 'I love this amazing pizza!' = POSITIVE (words: love, amazing)\n• 'This movie is terrible and boring.' = NEGATIVE (words: terrible, boring)\n• 'The weather is okay today.' = NEUTRAL (words: okay)\n\nTry typing a sentence and I'll help you spot the emotion words!";
    }
    
    if (input.includes('positive words') || input.includes('happy words')) {
      return "Positive words are like sunshine! ☀️ Here are some favorites:\n\n🌟 Amazing, awesome, fantastic, wonderful\n💕 Love, adore, enjoy, like\n😄 Happy, excited, cheerful, joyful\n👍 Great, excellent, perfect, brilliant\n\nWhen you see these words, they usually mean someone feels good!";
    }
    
    if (input.includes('negative words') || input.includes('sad words')) {
      return "Negative words show when someone feels upset or unhappy. 😔 Here are some examples:\n\n😢 Sad, disappointed, upset, hurt\n😡 Angry, furious, annoyed, frustrated\n👎 Bad, terrible, awful, horrible\n😴 Boring, dull, uninteresting\n\nThese words help us understand when someone needs comfort or help!";
    }
    
    if (input.includes('practice') || input.includes('learn more')) {
      return "I love that you want to practice! 🚀 Here are some fun ways to learn:\n\n1. 🎯 Try the Practice Zone - it has lots of exercises!\n2. 📝 Write your own sentences and I'll help analyze them\n3. 🎮 Play emotion guessing games with friends\n4. 📚 Read stories and find the emotion words\n\nWhat sounds most fun to you?";
    }
    
    if (input.includes('help') || input.includes('confused')) {
      return "No worries! Learning is all about asking questions! 🤗 I'm here to help you understand. What specific part would you like me to explain differently? Remember, there's no such thing as a silly question - every expert started by being curious just like you!";
    }
    
    // Try to analyze the user's input if it looks like a sentence
    if (input.length > 10 && !input.includes('?')) {
      const positiveWords = ['love', 'amazing', 'great', 'wonderful', 'awesome', 'fantastic', 'excellent', 'perfect', 'brilliant', 'happy', 'good', 'nice', 'beautiful', 'fun', 'exciting'];
      const negativeWords = ['hate', 'terrible', 'awful', 'horrible', 'bad', 'worst', 'angry', 'disappointed', 'boring', 'ugly', 'stupid', 'annoying', 'sad'];
      
      const words = input.split(/\W+/);
      const foundPositive = words.filter(word => positiveWords.includes(word));
      const foundNegative = words.filter(word => negativeWords.includes(word));
      
      if (foundPositive.length > 0 || foundNegative.length > 0) {
        let response = "Let me analyze that sentence for you! 🔍\n\n";
        
        if (foundPositive.length > foundNegative.length) {
          response += `This looks POSITIVE! 😊 I found these happy words: ${foundPositive.join(', ')}`;
        } else if (foundNegative.length > foundPositive.length) {
          response += `This looks NEGATIVE! 😔 I found these sad words: ${foundNegative.join(', ')}`;
        } else {
          response += "This looks NEUTRAL! 😐 I found both positive and negative words, so they balance out.";
        }
        
        return response + "\n\nGreat job practicing! Try another sentence if you'd like! 🌟";
      }
    }
    
    // Default responses
    const defaultResponses = [
      "That's an interesting question! 🤔 Can you tell me more about what you'd like to learn?",
      "I want to help you learn! 💫 Try asking me about sentiment analysis, emotion words, or how computers understand feelings!",
      "Great question! 🌟 I love curious learners! What specific part of sentiment analysis interests you most?",
      "I'm here to make learning fun! 🎉 Ask me anything about emotions in text, and I'll explain it in a simple way!"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputText);
    }
  };

  const addSuggestion = (suggestion: string) => {
    sendMessage(suggestion);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full w-16 h-16 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card className="bg-white border-0 shadow-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg">EmoBot Assistant</CardTitle>
                <p className="text-sm text-white/80">Your AI Learning Helper</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-purple-500 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.sender === 'bot' && (
                      <Bot className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    )}
                    {message.sender === 'user' && (
                      <User className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                    )}
                    <div className="whitespace-pre-wrap text-sm">{message.text}</div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 text-gray-800 p-3 rounded-lg rounded-bl-none max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-purple-500" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length <= 2 && (
            <div className="p-4 bg-white border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickSuggestions.slice(0, 3).map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => addSuggestion(suggestion)}
                    className="text-xs h-8 px-3 border-purple-200 text-purple-600 hover:bg-purple-50"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex space-x-2">
              <Input
                placeholder="Ask me about sentiment analysis..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 border-purple-200 focus:border-purple-400"
              />
              <Button
                onClick={() => sendMessage(inputText)}
                disabled={!inputText.trim() || isTyping}
                className="bg-purple-500 hover:bg-purple-600 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex items-center">
              <Lightbulb className="w-3 h-3 mr-1" />
              Type any sentence and I'll analyze its emotion!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatBot;
