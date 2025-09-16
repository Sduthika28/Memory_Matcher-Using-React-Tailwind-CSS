import { useState, useEffect } from 'react';
import GameCard from './GameCard';

export interface Card {
  id: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface GameBoardProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onGameEnd: (score: number, time: number) => void;
  score: number;
  setScore: (score: number) => void;
}

const EMOJIS = ['🐶', '🍎', '⚽', '⭐', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🍕', '🍔', '🍰', '🎈', '🌈', '🦋', '🌸', '🌺', '🌻', '🌼', '🌷', '🌹', '🎀', '💎', '🎊', '🎉', '🎁', '🎂', '🍭', '🍬', '🍓', '🍊'];

const GRID_CONFIGS = {
  easy: { size: 4, pairs: 8 },
  medium: { size: 6, pairs: 18 },
  hard: { size: 8, pairs: 32 },
};

const GameBoard = ({ difficulty, onGameEnd, score, setScore }: GameBoardProps) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  const { size, pairs } = GRID_CONFIGS[difficulty];

  // Initialize cards
  useEffect(() => {
    const shuffledEmojis = [...EMOJIS].sort(() => Math.random() - 0.5).slice(0, pairs);
    const cardPairs = [...shuffledEmojis, ...shuffledEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: `card-${index}`,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    
    setCards(cardPairs);
  }, [pairs]);

  // Handle card click
  const handleCardClick = (cardId: string) => {
    if (!gameStarted) {
      setGameStarted(true);
      setStartTime(Date.now());
    }

    if (flippedCards.length === 2) return;

    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      setTimeout(() => {
        if (firstCard?.emoji === secondCard?.emoji) {
          // Match found
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isMatched: true } 
              : card
          ));
          setScore(score + 10);
        } else {
          // No match
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isFlipped: false } 
              : card
          ));
          setScore(Math.max(0, score - 2));
        }
        setFlippedCards([]);
      }, 1000);
    }
  };

  // Check if game is complete
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
      if (startTime) {
        const endTime = Date.now();
        const totalTime = Math.floor((endTime - startTime) / 1000);
        onGameEnd(score, totalTime);
      }
    }
  }, [cards, score, startTime, onGameEnd]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div 
        className={`grid gap-2 md:gap-4 max-w-4xl mx-auto`}
        style={{ 
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          width: 'min(90vw, 600px)',
        }}
      >
        {cards.map((card) => (
          <GameCard
            key={card.id}
            id={card.id}
            emoji={card.emoji}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={handleCardClick}
            disabled={flippedCards.length === 2}
          />
        ))}
      </div>
    </div>
  );
};

export default GameBoard;