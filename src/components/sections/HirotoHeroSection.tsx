import React from 'react';
import { RubiksCubeCanvas } from '../3d/RubiksCubeCanvas';
import type { CubeFace } from '../3d/cubeTypes';
import { FACE_CONFIGS } from '../3d/cubeTypes';

interface HirotoHeroSectionProps {
  activeFace: CubeFace;
  onFaceSelect: (face: CubeFace) => void;
  onSetHoverLabel: (label: string | null) => void;
  onScrollToNext: () => void;
}

export const HirotoHeroSection: React.FC<HirotoHeroSectionProps> = ({
  activeFace,
  onFaceSelect,
  onSetHoverLabel,
  onScrollToNext,
}) => {
  return (
    <section
      id="hero"
      className="relative w-full h-[100svh] min-h-[640px] flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-24 pb-8 overflow-hidden select-none bg-[#F7F5EF] text-[#0B0B0A]"
    >
      {/* 1. TOP-LEFT PROFILE BLOCK (Matching Hiroto's .home-profile) */}
      <div className="z-20 max-w-[540px] pointer-events-auto">
        <p className="text-[11px] sm:text-[12px] font-mono tracking-[0.06em] text-[#0B0B0A]/60 uppercase mb-2">
          Computer Science Undergraduate
        </p>

        <h1 className="text-[38px] sm:text-[54px] lg:text-[72px] font-bold tracking-[-0.02em] leading-[0.95] uppercase text-[#0B0B0A]">
          GNANESH GORLE
        </h1>

        <p className="mt-4 text-[13px] sm:text-[15px] text-[#0B0B0A]/75 max-w-[420px] leading-relaxed font-sans">
          Exploring the intersection of Computer Science, Artificial Intelligence and Data Science.
        </p>
      </div>

      {/* 2. CENTRAL 3D RUBIK'S CUBE (The Hero Visual Identity) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-auto">
        <div className="w-full h-full max-w-[1200px] max-h-[900px] flex items-center justify-center">
          <RubiksCubeCanvas
            activeFace={activeFace}
            onFaceSelect={onFaceSelect}
            onFaceHover={(face) => {
              if (face) {
                onSetHoverLabel(`FACE: ${FACE_CONFIGS[face].label.toUpperCase()}`);
              } else {
                onSetHoverLabel(null);
              }
            }}
          />
        </div>
      </div>

      {/* 3. BOTTOM METADATA & SCROLL FOOTER */}
      <div className="z-20 w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pointer-events-none">
        {/* Bottom-left meta grid (.home-meta matching Hiroto) */}
        <dl className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-[#0B0B0A]/15 pt-3 max-w-[580px] w-full pointer-events-auto">
          <div>
            <dt className="text-[10px] font-mono tracking-widest text-[#0B0B0A]/50 uppercase">Base</dt>
            <dd className="text-[11px] sm:text-[12px] font-medium tracking-wide text-[#0B0B0A] uppercase mt-1">
              Visakhapatnam, IN
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-mono tracking-widest text-[#0B0B0A]/50 uppercase">Focus</dt>
            <dd className="text-[11px] sm:text-[12px] font-medium tracking-wide text-[#0B0B0A] uppercase mt-1">
              CS / AI / Data / Dev
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-mono tracking-widest text-[#0B0B0A]/50 uppercase">Index</dt>
            <dd className="text-[11px] sm:text-[12px] font-medium tracking-wide text-[#0B0B0A] uppercase mt-1">
              Portfolio 2026
            </dd>
          </div>
        </dl>

        {/* Bottom-right: Minimal Scroll Indicator */}
        <div className="pointer-events-auto flex items-center">
          <button
            onClick={onScrollToNext}
            onMouseEnter={() => onSetHoverLabel('EXPLORE')}
            onMouseLeave={() => onSetHoverLabel(null)}
            className="group flex flex-col items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 hover:text-[#0B0B0A] transition-colors focus:outline-none"
          >
            <span>SCROLL</span>
            <div className="w-[1px] h-7 bg-[#0B0B0A]/20 relative overflow-hidden">
              <div className="w-full h-full bg-[#1B4332] -translate-y-full group-hover:translate-y-0 animate-[shimmer_2s_infinite]" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
