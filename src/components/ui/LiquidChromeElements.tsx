import React, { useRef, useEffect } from 'react';

interface ChromeOrbProps {
  className?: string;
  size?: number;
  highlightIntensity?: number;
}

export const LiquidChromeSphere: React.FC<ChromeOrbProps> = ({ 
  className = "w-40 h-40", 
  size = 180,
  highlightIntensity = 1
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.44;

      ctx.clearRect(0, 0, width, height);

      // Save for clipping
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Base liquid chrome gradient
      const baseGrad = ctx.createRadialGradient(
        cx - radius * 0.35 * Math.cos(time * 0.6), 
        cy - radius * 0.35 * Math.sin(time * 0.6), 
        radius * 0.05, 
        cx, 
        cy, 
        radius
      );
      baseGrad.addColorStop(0, '#FFFFFF');
      baseGrad.addColorStop(0.18, '#F2F1F5');
      baseGrad.addColorStop(0.38, '#AFA9B8');
      baseGrad.addColorStop(0.65, '#352D3D');
      baseGrad.addColorStop(0.85, '#E5E4E8');
      baseGrad.addColorStop(1, '#1A1520');

      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Liquid reflection ribbons sweeping across
      const ribbonGrad = ctx.createLinearGradient(
        cx - radius + Math.sin(time) * 30, 
        cy - radius, 
        cx + radius + Math.cos(time) * 30, 
        cy + radius
      );
      ribbonGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      ribbonGrad.addColorStop(0.2, 'rgba(240, 238, 245, 0.4)');
      ribbonGrad.addColorStop(0.45, 'rgba(30, 24, 35, 0.7)');
      ribbonGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.95)');
      ribbonGrad.addColorStop(0.75, 'rgba(75, 60, 75, 0.5)');
      ribbonGrad.addColorStop(0.9, 'rgba(255, 255, 255, 0.7)');
      ribbonGrad.addColorStop(1, 'rgba(20, 16, 24, 0.9)');

      ctx.fillStyle = ribbonGrad;
      ctx.beginPath();
      ctx.ellipse(
        cx + Math.sin(time * 0.8) * 15,
        cy + Math.cos(time * 0.8) * 15,
        radius * 0.95,
        radius * 0.55,
        time * 0.4,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Sharp specular hotspot (Fresnel chrome reflection)
      const spotGrad = ctx.createRadialGradient(
        cx - radius * 0.4, 
        cy - radius * 0.4, 
        0, 
        cx - radius * 0.4, 
        cy - radius * 0.4, 
        radius * 0.45
      );
      spotGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * highlightIntensity})`);
      spotGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.5)');
      spotGrad.addColorStop(0.8, 'rgba(230, 225, 240, 0.05)');
      spotGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.arc(cx - radius * 0.4, cy - radius * 0.4, radius * 0.45, 0, Math.PI * 2);
      ctx.fill();

      // Dark horizon rim reflection typical of high-end liquid metal
      const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.82, cx, cy, radius);
      rimGrad.addColorStop(0, 'transparent');
      rimGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.7)');
      rimGrad.addColorStop(1, 'rgba(15, 12, 18, 0.85)');

      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [highlightIntensity]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <canvas 
        ref={canvasRef} 
        width={size} 
        height={size} 
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(41,35,41,0.3)] filter contrast-125"
      />
    </div>
  );
};

export const LiquidChromeSculpture: React.FC<{ className?: string }> = ({ className = "w-64 h-32" }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg viewBox="0 0 400 200" className="w-full h-full filter drop-shadow-[0_12px_24px_rgba(41,35,41,0.25)]">
        <defs>
          <linearGradient id="chromeFlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#D2CFD9" />
            <stop offset="30%" stopColor="#1C1822" />
            <stop offset="48%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#7E7587" />
            <stop offset="82%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#2E2835" />
          </linearGradient>

          <linearGradient id="chromeGloss" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="70%" stopColor="#1F1A25" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.8" />
          </linearGradient>

          <filter id="chromeBevel" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="5" specularConstant="1.2" specularExponent="20" lightingColor="#FFFFFF" result="specular">
              <fePointLight x="180" y="50" z="200" />
            </feSpecularLighting>
            <feComposite in="specular" in2="SourceAlpha" operator="in" result="specularCut" />
            <feComposite in="SourceGraphic" in2="specularCut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
          </filter>
        </defs>

        {/* Liquid chrome ribbon loop 1 */}
        <path
          d="M 40 100 C 80 20, 160 30, 200 100 C 240 170, 320 180, 360 100 C 320 30, 240 30, 200 100 C 160 170, 80 180, 40 100 Z"
          fill="url(#chromeFlow)"
          filter="url(#chromeBevel)"
          stroke="url(#chromeGloss)"
          strokeWidth="2.5"
        />

        {/* Orbiting liquid mercury drop */}
        <ellipse cx="200" cy="100" rx="22" ry="14" fill="url(#chromeFlow)" filter="url(#chromeBevel)" />
        <circle cx="194" cy="95" r="4" fill="#FFFFFF" opacity="0.9" />
      </svg>
    </div>
  );
};
