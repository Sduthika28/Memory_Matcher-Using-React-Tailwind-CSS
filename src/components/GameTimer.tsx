import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface GameTimerProps {
  startTime: number | null;
  isGameActive: boolean;
}

const GameTimer = ({ startTime, isGameActive }: GameTimerProps) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isGameActive && startTime) {
      interval = setInterval(() => {
        setTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [startTime, isGameActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2 bg-secondary/50 backdrop-blur-sm rounded-xl px-4 py-2 border border-border">
      <Clock className="w-5 h-5 text-primary" />
      <span className="text-lg font-bold font-mono">
        {formatTime(time)}
      </span>
    </div>
  );
};

export default GameTimer;