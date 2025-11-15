import { useState, useEffect } from 'react';
import { EventBus } from '../game/EventBus';

export const StatsCounter = () => {
  const [coinCount, setCoinCount] = useState(0);
  const [xp, setXp] = useState(0);

  useEffect(() => {
    const handleCoinCollected = () => {
      setCoinCount((prev) => prev + 1);
    };

    const handleBarrelSmashed = () => {
      setXp((prev) => prev + 1);
    };

    EventBus.on('coin-collected', handleCoinCollected);
    EventBus.on('barrel-smashed', handleBarrelSmashed);

    return () => {
      EventBus.off('coin-collected', handleCoinCollected);
      EventBus.off('barrel-smashed', handleBarrelSmashed);
    };
  }, []);

  return (
    <div className="fixed top-3 left-3 z-50">
      <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl px-3 py-2 border-2 border-gray-700/50 shadow-lg">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <img
              src="/assets/img/coin.png"
              alt="Coin"
              className="w-5 h-5 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
            <span className="text-yellow-400 font-bold text-base">{coinCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <img
              src="/assets/img/barrel.png"
              alt="Barrel"
              className="w-5 h-5 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
            <span className="text-purple-400 font-bold text-base">{xp}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
