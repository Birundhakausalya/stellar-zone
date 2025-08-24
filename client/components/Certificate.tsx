import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Download, Share, Award, Calendar, CheckCircle } from 'lucide-react';

interface CertificateProps {
  studentName?: string;
  score: number;
  totalQuestions: number;
  completionDate?: Date;
  onDownload?: () => void;
  onShare?: () => void;
}

const Certificate: React.FC<CertificateProps> = ({
  studentName = "EmoBot Learner",
  score,
  totalQuestions,
  completionDate = new Date(),
  onDownload,
  onShare
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const getAchievementLevel = () => {
    if (percentage === 100) return { level: "Expert", emoji: "🏆", color: "text-yellow-600", bgColor: "bg-yellow-50" };
    if (percentage >= 80) return { level: "Advanced", emoji: "⭐", color: "text-blue-600", bgColor: "bg-blue-50" };
    if (percentage >= 60) return { level: "Intermediate", emoji: "🎯", color: "text-green-600", bgColor: "bg-green-50" };
    return { level: "Beginner", emoji: "🌟", color: "text-purple-600", bgColor: "bg-purple-50" };
  };

  const achievement = getAchievementLevel();

  const downloadCertificate = () => {
    // Create a canvas to generate the certificate image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#a855f7');
    gradient.addColorStop(0.5, '#ec4899');
    gradient.addColorStop(1, '#3b82f6');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add certificate border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Add inner border
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Add title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Achievement', canvas.width / 2, 120);

    // Add subtitle
    ctx.font = '24px Arial';
    ctx.fillText('EmoBot Academy', canvas.width / 2, 160);

    // Add student name
    ctx.font = 'bold 28px Arial';
    ctx.fillText(`Awarded to: ${studentName}`, canvas.width / 2, 220);

    // Add achievement
    ctx.font = '20px Arial';
    ctx.fillText('For successfully completing the', canvas.width / 2, 280);
    ctx.fillText('Sentiment Analysis Practice Course', canvas.width / 2, 310);

    // Add score
    ctx.font = 'bold 24px Arial';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`Score: ${score}/${totalQuestions} (${percentage}%)`, canvas.width / 2, 360);
    ctx.fillText(`Achievement Level: ${achievement.level}`, canvas.width / 2, 390);

    // Add date
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px Arial';
    ctx.fillText(`Date: ${completionDate.toLocaleDateString()}`, canvas.width / 2, 450);

    // Add footer
    ctx.font = '14px Arial';
    ctx.fillText('🤖 Certified by EmoBot Academy', canvas.width / 2, 520);

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `EmoBot_Certificate_${studentName.replace(/\s+/g, '_')}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    });

    if (onDownload) onDownload();
  };

  const shareCertificate = () => {
    if (navigator.share) {
      navigator.share({
        title: 'EmoBot Academy Certificate',
        text: `I just earned a ${achievement.level} certificate from EmoBot Academy with ${percentage}% score! 🎉`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      const text = `I just earned a ${achievement.level} certificate from EmoBot Academy with ${percentage}% score! 🎉`;
      navigator.clipboard.writeText(text);
      alert('Certificate text copied to clipboard!');
    }

    if (onShare) onShare();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Certificate Display */}
      <Card className="bg-white border-0 shadow-2xl overflow-hidden">
        <div className="relative">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 opacity-10"></div>
          
          {/* Border decoration */}
          <div className="absolute inset-4 border-4 border-yellow-400 rounded-lg"></div>
          <div className="absolute inset-8 border-2 border-purple-300 rounded-lg"></div>
          
          <CardContent className="relative p-12 text-center">
            {/* Header */}
            <div className="mb-8">
              <div className="flex justify-center items-center space-x-3 mb-4">
                <Trophy className="w-12 h-12 text-yellow-500" />
                <h1 className="text-4xl font-bold text-gray-800">Certificate of Achievement</h1>
                <Trophy className="w-12 h-12 text-yellow-500" />
              </div>
              <div className="flex justify-center items-center space-x-2">
                <Award className="w-6 h-6 text-purple-600" />
                <p className="text-xl text-purple-700 font-semibold">EmoBot Academy</p>
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>

            {/* Main Content */}
            <div className="mb-8 space-y-6">
              <p className="text-lg text-gray-700">This certificate is proudly awarded to</p>
              
              <div className="py-4 px-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
                <h2 className="text-3xl font-bold text-purple-800">{studentName}</h2>
              </div>

              <p className="text-lg text-gray-700">
                For successfully completing the<br />
                <span className="font-bold text-purple-700">Sentiment Analysis Practice Course</span>
              </p>

              {/* Achievement Badge */}
              <div className="flex justify-center">
                <Badge className={`${achievement.bgColor} ${achievement.color} text-lg px-6 py-3 font-bold border-2 border-current`}>
                  <span className="text-2xl mr-2">{achievement.emoji}</span>
                  {achievement.level} Level Achieved!
                </Badge>
              </div>

              {/* Score Display */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border-2 border-green-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600">{score}</div>
                    <div className="text-sm text-gray-600">Correct Answers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">{percentage}%</div>
                    <div className="text-sm text-gray-600">Final Score</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600">{totalQuestions}</div>
                    <div className="text-sm text-gray-600">Total Questions</div>
                  </div>
                </div>
              </div>

              {/* Completion Details */}
              <div className="flex justify-center items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Completed: {completionDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t-2 border-gray-200 pt-6">
              <p className="text-gray-600 mb-4">
                <span className="text-2xl">🤖</span> Certified by EmoBot Academy - Learning Emotions with AI!
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={downloadCertificate}
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-6"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Certificate
                </Button>
                <Button
                  onClick={shareCertificate}
                  variant="outline"
                  className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 font-bold py-3 px-6"
                >
                  <Share className="w-5 h-5 mr-2" />
                  Share Achievement
                </Button>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>

      {/* Floating decorative elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-20 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            {['🏆', '⭐', '🎉', '🌟', '🎯'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
