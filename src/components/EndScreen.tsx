import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Clock, Star, RotateCcw } from 'lucide-react';

interface EndScreenProps {
  score: number;
  time: number;
  difficulty: 'easy' | 'medium' | 'hard';
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

const EndScreen = ({ score, time, difficulty, onPlayAgain, onBackToMenu }: EndScreenProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyInfo = (diff: string) => {
    switch (diff) {
      case 'easy': return { emoji: '😊', name: 'Easy', pairs: 8 };
      case 'medium': return { emoji: '🤔', name: 'Medium', pairs: 18 };
      case 'hard': return { emoji: '🤯', name: 'Hard', pairs: 32 };
      default: return { emoji: '😊', name: 'Easy', pairs: 8 };
    }
  };

  const diffInfo = getDifficultyInfo(difficulty);
  
  // Calculate performance rating
  const getPerformanceRating = () => {
    const maxPossibleScore = diffInfo.pairs * 10; // Perfect score
    const scoreRatio = score / maxPossibleScore;
    
    if (scoreRatio >= 0.9) return { stars: 3, message: 'Perfect!' };
    if (scoreRatio >= 0.7) return { stars: 2, message: 'Great job!' };
    return { stars: 1, message: 'Good effort!' };
  };

  const performance = getPerformanceRating();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        <Card className="bg-card/90 backdrop-blur-sm border-border animate-bounce-in">
          <CardHeader className="text-center space-y-4">
            <div className="text-6xl">🎉</div>
            <CardTitle className="text-4xl bg-gradient-to-r from-success to-accent bg-clip-text text-transparent">
              Congratulations!
            </CardTitle>
            <p className="text-xl text-muted-foreground">
              You completed the {diffInfo.emoji} {diffInfo.name} level!
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Performance Stars */}
            <div className="flex justify-center gap-2">
              {[1, 2, 3].map((star) => (
                <Star
                  key={star}
                  className={`w-8 h-8 ${
                    star <= performance.stars
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-muted-foreground'
                  }`}
                />
              ))}
            </div>
            <p className="text-lg font-semibold text-success">
              {performance.message}
            </p>

            {/* Game Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-6 h-6 text-accent" />
                  <span className="font-semibold">Score</span>
                </div>
                <div className="text-2xl font-bold text-accent">{score}</div>
              </div>

              <div className="bg-secondary/50 rounded-xl p-4 border border-border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="w-6 h-6 text-primary" />
                  <span className="font-semibold">Time</span>
                </div>
                <div className="text-2xl font-bold text-primary font-mono">
                  {formatTime(time)}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={onPlayAgain}
                className="flex-1 game-button"
                size="lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </Button>
              <Button
                onClick={onBackToMenu}
                variant="outline"
                className="flex-1"
                size="lg"
              >
                Back to Menu
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EndScreen;