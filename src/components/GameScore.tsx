import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';

interface GameScoreProps {
  score: number;
}

const GameScore = ({ score }: GameScoreProps) => {
  const [prevScore, setPrevScore] = useState(score);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (score !== prevScore) {
      setIsAnimating(true);
      setPrevScore(score);
      setTimeout(() => setIsAnimating(false), 400);
    }
  }, [score, prevScore]);

  return (
    <div className="flex items-center gap-2 bg-secondary/50 backdrop-blur-sm rounded-xl px-4 py-2 border border-border">
      <Trophy className="w-5 h-5 text-accent" />
      <span className={`text-lg font-bold font-mono ${isAnimating ? 'score-pop' : ''}`}>
        {score}
      </span>
    </div>
  );
};

export default GameScore;