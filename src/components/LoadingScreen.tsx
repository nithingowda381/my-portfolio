import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
          return 100;
        }
        const diff = Math.floor(Math.random() * 20) + 12;
        return Math.min(prev + diff, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#F4F4F0] flex flex-col items-center justify-center p-6 select-none">
      <div className="max-w-xs w-full space-y-3">
        {/* Just "LOADING" & percentage */}
        <div className="flex items-center justify-between font-mono text-xs font-bold text-[#121212]">
          <span>LOADING</span>
          <span>{progress}%</span>
        </div>

        {/* Minimal Hard-Edge Loading Bar Animation */}
        <div className="w-full h-4 bg-white border-2 border-[#121212] shadow-[3px_3px_0px_#121212] overflow-hidden p-0.5">
          <div
            className="h-full bg-[#FFE500] border-r-2 border-[#121212] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
