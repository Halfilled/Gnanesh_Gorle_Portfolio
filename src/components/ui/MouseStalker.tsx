import React, { useEffect, useState } from 'react';

interface MouseStalkerProps {
  label?: string | null;
  mode?: 'default' | 'cube' | 'link' | 'view';
}

export const MouseStalker: React.FC<MouseStalkerProps> = ({
  label,
  mode = 'default',
}) => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let animId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const loop = () => {
      // Smooth spring interpolation
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setPos({ x: currentX, y: currentY });
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [visible]);

  // Hide on touch devices
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  const isExpanded = Boolean(label);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-50 transition-opacity duration-300"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        opacity: visible ? 1 : 0,
        willChange: 'transform',
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-200 ease-out ${
          isExpanded
            ? 'h-8 px-3.5 bg-[#0B0B0A] text-[#F7F5EF] rounded-full border border-[#F7F5EF]/30 shadow-xl'
            : 'w-4 h-4 rounded-full bg-[#0B0B0A]/80 border border-[#F7F5EF]/60 shadow-md'
        }`}
      >
        {isExpanded && (
          <span className="text-[10px] font-mono tracking-widest uppercase font-semibold whitespace-nowrap flex items-center gap-1.5">
            {mode === 'cube' && <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] animate-pulse" />}
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
