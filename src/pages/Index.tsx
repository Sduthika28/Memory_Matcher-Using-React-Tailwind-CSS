import { useState } from 'react';
import StartScreen from '@/components/StartScreen';
import GameBoard from '@/components/GameBoard';
import GameTimer from '@/components/GameTimer';
import GameScore from '@/components/GameScore';
import EndScreen from '@/components/EndScreen';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

type GameState = 'menu' | 'playing' | 'ended';
type Difficulty = 'easy' | 'medium' | 'hard';

const Index = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [score, setScore] = useState(0);
  const [finalTime, setFinalTime] = useState(0);
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);

  const handleStartGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setScore(0);
    setGameStartTime(null);
    setGameState('playing');
  };

  const handleGameEnd = (finalScore: number, time: number) => {
    setScore(finalScore);
    setFinalTime(time);
    setGameState('ended');
  };

  const handlePlayAgain = () => {
    setScore(0);
    setGameStartTime(null);
    setGameState('playing');
  };

  const handleBackToMenu = () => {
    setGameState('menu');
    setScore(0);
    setGameStartTime(null);
  };

  if (gameState === 'menu') {
    return <StartScreen onStartGame={handleStartGame} />;
  }

  if (gameState === 'ended') {
    return (
      <EndScreen
        score={score}
        time={finalTime}
        difficulty={difficulty}
        onPlayAgain={handlePlayAgain}
        onBackToMenu={handleBackToMenu}
      />
    );
  }

  return (
    <div className="min-h-screen p-4">
      {/* Game Header */}
      <div className="flex justify-between items-center mb-6 max-w-4xl mx-auto">
        <Button
          onClick={handleBackToMenu}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          Menu
        </Button>

        <div className="flex items-center gap-4">
          <GameScore score={score} />
          <GameTimer 
            startTime={gameStartTime} 
            isGameActive={gameState === 'playing'} 
          />
        </div>
      </div>

      {/* Game Board */}
      <div className="flex justify-center">
        <GameBoard
          difficulty={difficulty}
          onGameEnd={handleGameEnd}
          score={score}
          setScore={setScore}
        />
      </div>
    </div>
  );
};

export default Index;
