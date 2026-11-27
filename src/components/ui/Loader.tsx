import React, { useState, useEffect } from 'react';

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 350);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 8;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#F7F5EF] text-[#0B0B0A] flex flex-col justify-between p-8 sm:p-14 select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-[#0B0B0A]/50 uppercase">
        <span>GNANESH GORLE</span>
        <span>INDEX 2026</span>
      </div>

      {/* Center Minimal Typography */}
      <div className="max-w-[600px]">
        <div className="text-[12px] font-mono tracking-widest text-[#1B4332] uppercase mb-3">
          3D CUBE NAVIGATION INITIALIZING
        </div>
        <div className="text-[32px] sm:text-[48px] font-bold tracking-tight uppercase leading-none">
          PORTFOLIO ARCHIVE
        </div>
        <p className="text-[14px] text-[#0B0B0A]/60 mt-3 font-sans">
          Exploring the intersection of Computer Science, Artificial Intelligence and Data Science.
        </p>

        {/* Minimal Progress Bar */}
        <div className="mt-8 pt-6 border-t border-[#0B0B0A]/15 flex items-center justify-between gap-6">
          <div className="flex-1 h-[2px] bg-[#0B0B0A]/15 relative overflow-hidden">
            <div
              className="h-full bg-[#0B0B0A] transition-all duration-150 ease-out"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <span className="text-[13px] font-mono font-semibold text-[#0B0B0A] tracking-wider min-w-[45px] text-right">
            {Math.min(progress, 100)}%
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-[#0B0B0A]/40 uppercase">
        <span>COMPUTER SCIENCE UNDERGRADUATE</span>
        <span>VISAKHAPATNAM, IN</span>
      </div>
    </div>
  );
};
