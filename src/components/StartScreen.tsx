import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface StartScreenProps {
  onStartGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
}

const StartScreen = ({ onStartGame }: StartScreenProps) => {
  const difficulties = [
    {
      level: 'easy' as const,
      title: 'Easy',
      description: '4×4 Grid (8 pairs)',
      emoji: '😊',
      color: 'from-green-500 to-emerald-600',
    },
    {
      level: 'medium' as const,
      title: 'Medium', 
      description: '6×6 Grid (18 pairs)',
      emoji: '🤔',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      level: 'hard' as const,
      title: 'Hard',
      description: '8×8 Grid (32 pairs)',
      emoji: '🤯',
      color: 'from-red-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Game Title */}
        <div className="mb-12 animate-bounce-in">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Memory Match
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Flip cards, find pairs, and test your memory! 🧠
          </p>
        </div>

        {/* Difficulty Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {difficulties.map((diff) => (
            <Card
              key={diff.level}
              className="relative overflow-hidden border-border bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => onStartGame(diff.level)}
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-2">{diff.emoji}</div>
                <CardTitle className="text-2xl">{diff.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {diff.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full game-button"
                  size="lg"
                >
                  Start Game
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Game Rules */}
        <Card className="bg-secondary/30 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-xl">How to Play</CardTitle>
          </CardHeader>
          <CardContent className="text-left">
            <ul className="space-y-2 text-muted-foreground">
              <li>• Click cards to flip them over</li>
              <li>• Find matching pairs to keep them revealed</li>
              <li>• Complete all pairs to win the game</li>
              <li>• Earn +10 points for matches, lose -2 for mismatches</li>
              <li>• Try to finish as quickly as possible!</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StartScreen;