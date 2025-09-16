import { useState, useEffect } from 'react';

interface GameCardProps {
  id: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: (id: string) => void;
  disabled: boolean;
}

const GameCard = ({ id, emoji, isFlipped, isMatched, onClick, disabled }: GameCardProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isMatched) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }
  }, [isMatched]);

  const handleClick = () => {
    if (!disabled && !isFlipped && !isMatched) {
      onClick(id);
    }
  };

  return (
    <div
      className={`memory-card cursor-pointer select-none ${
        isFlipped || isMatched ? 'flipped' : ''
      } ${isAnimating ? 'matched-card' : ''}`}
      onClick={handleClick}
      style={{ aspectRatio: '1' }}
    >
      <div className="memory-card-inner h-full">
        {/* Card Back */}
        <div className="memory-card-face memory-card-back">
          <div className="text-2xl font-bold text-primary/60">🃏</div>
        </div>
        
        {/* Card Front */}
        <div className="memory-card-face memory-card-front">
          <div className="text-3xl md:text-4xl animate-bounce-in">
            {emoji}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;