import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';

interface HangingCardProps {
  isFlipped: boolean;
  onFlip: () => void;
}

export const HangingIDCard: React.FC<HangingCardProps> = ({ isFlipped, onFlip }) => {
  return (
    <div 
      className="relative flex flex-col items-center select-none cursor-pointer group" 
      onClick={onFlip}
      title="Click to flip ID badge"
    >
      
      {/* 1. LANYARD STRAP & METAL CARABINER CLIP */}
      <div className="flex flex-col items-center relative z-20 pointer-events-none">
        
        {/* Black Fabric Woven Ribbon descending from top */}
        <div className="w-5 sm:w-6 h-28 sm:h-36 bg-[#101010] shadow-md relative flex flex-col items-center justify-between py-1 overflow-hidden">
          {/* Subtle herringbone woven texture */}
          <div className="w-full h-full opacity-30 bg-[repeating-linear-gradient(45deg,#ffffff,#ffffff_1px,transparent_1px,transparent_3px)]" />
        </div>

        {/* Metallic Clasp Ring */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[3px] border-[#D5D5D5] bg-gradient-to-tr from-[#1a1a1a] via-[#888888] to-[#f0f0f0] shadow-md -mt-2 relative z-10 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-[#101010]" />
        </div>

        {/* Metallic Swivel Snap Hook Clip */}
        <div className="w-3.5 h-7 sm:w-4 sm:h-8 bg-gradient-to-b from-[#e8e8e8] via-[#a8a8a8] to-[#555555] rounded-sm shadow-md -mt-1 relative z-10 border border-[#444444]" />
        
        {/* Badge Slot Punch Ring */}
        <div className="w-7 h-2 sm:w-8 sm:h-2.5 rounded-full bg-[#101010] border border-white/20 -mt-1 shadow-inner relative z-30" />
      </div>

      {/* 2. THE 3D FLIPPABLE IDENTITY BADGE */}
      <div 
        className="relative w-[240px] sm:w-[270px] md:w-[280px] h-[370px] sm:h-[410px] md:h-[430px] -mt-1"
        style={{ perspective: '1200px' }}
      >
        <div 
          className="w-full h-full relative transition-transform duration-700 ease-out"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          
          {/* ==================== FRONT OF ID CARD ==================== */}
          <div 
            className="absolute inset-0 w-full h-full rounded-[22px] bg-[#E6D5BD] text-[#101010] p-4 sm:p-5 flex flex-col justify-between overflow-hidden border border-[#101010]/15"
            style={{ 
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(16, 16, 16, 0.45), 0 10px 20px -8px rgba(16, 16, 16, 0.3)'
            }}
          >
            {/* Top Lanyard Slot Graphic Hole */}
            <div className="w-10 sm:w-12 h-2 rounded-full bg-[#101010]/20 border border-[#101010]/30 mx-auto shadow-inner" />

            {/* Candidate Photograph */}
            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden relative border border-[#101010]/20 shadow-sm bg-[#dcd0bc] my-2">
              <img 
                src="/assets/gnanesh_badge_photo.png" 
                alt="Gnanesh Gorle" 
                className="w-full h-full object-cover object-center contrast-105 group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  // Fallback to verified presentation photo if needed
                  (e.target as HTMLImageElement).src = PERSONAL_INFO.photoPath;
                }}
              />
            </div>

            {/* Identification Typography */}
            <div className="space-y-1 text-left">
              <div className="font-serif font-black text-xl sm:text-2xl tracking-tight text-[#101010] leading-none uppercase">
                <div>GNANESH</div>
                <div>GORLE</div>
              </div>

              {/* Thin Divider Line */}
              <div className="w-full h-[1.5px] bg-[#101010]/30 my-1.5" />

              {/* Department / Stream */}
              <div className="text-[10px] sm:text-[11px] font-mono tracking-widest text-[#101010] font-bold uppercase">
                CSE &bull; DATA SCIENCE
              </div>
            </div>

            {/* Realistic Barcode Graphic at Bottom */}
            <div className="pt-2">
              <div className="flex items-center justify-between gap-[2px] h-7 sm:h-8 opacity-90">
                {[3, 1, 4, 2, 1, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3].map((w, idx) => (
                  <div 
                    key={idx} 
                    className="bg-[#101010] h-full" 
                    style={{ width: `${w * 1.2}px` }} 
                  />
                ))}
              </div>
            </div>

          </div>

          {/* ==================== REVERSE SIDE OF ID CARD ==================== */}
          <div 
            className="absolute inset-0 w-full h-full rounded-[22px] bg-[#E6D5BD] text-[#101010] p-4 sm:p-5 flex flex-col justify-between overflow-hidden border border-[#101010]/15"
            style={{ 
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              boxShadow: '0 25px 50px -12px rgba(16, 16, 16, 0.45), 0 10px 20px -8px rgba(16, 16, 16, 0.3)'
            }}
          >
            {/* Top Lanyard Slot Graphic Hole */}
            <div className="w-10 sm:w-12 h-2 rounded-full bg-[#101010]/20 border border-[#101010]/30 mx-auto shadow-inner mb-2" />

            <div className="text-left space-y-2">
              <div className="flex items-center justify-between border-b border-[#101010]/20 pb-1.5">
                <span className="text-[9px] font-mono tracking-widest text-[#D5360C] uppercase font-bold">
                  CREDENTIALS DOSSIER
                </span>
                <span className="text-[9px] font-mono text-[#101010]/60 font-semibold">
                  ANITS '27
                </span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-base text-[#101010] leading-tight">
                  Software Engineer &bull; AI Developer
                </h4>
                <p className="text-[10px] text-[#101010]/80 leading-relaxed mt-1 font-normal">
                  Focused on high-performance backend systems, modular REST APIs, and Gemini AI agentic integration.
                </p>
              </div>

              {/* Core Stack */}
              <div>
                <span className="text-[9px] font-mono uppercase text-[#D5360C] font-bold block mb-1">
                  Core Technologies
                </span>
                <div className="flex flex-wrap gap-1">
                  {['Python', 'Flask', 'Django', 'PostgreSQL', 'Gemini AI', 'REST APIs'].map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 rounded bg-[#101010] text-[#E6D5BD] text-[9px] font-mono font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Links */}
              <div className="space-y-1 pt-1">
                <span className="text-[9px] font-mono uppercase text-[#D5360C] font-bold block">
                  Verified Online Links
                </span>
                
                <a 
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/5 hover:bg-black/10 border border-[#101010]/15 transition-all text-xs group"
                >
                  <div className="flex items-center gap-1.5">
                    <GithubIcon className="w-3 h-3 text-[#D5360C]" />
                    <span className="font-mono text-[9px] font-bold text-[#101010]">github.com/Gnanesh99</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#101010]/60 group-hover:text-[#D5360C]" />
                </a>

                <a 
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/5 hover:bg-black/10 border border-[#101010]/15 transition-all text-xs group"
                >
                  <div className="flex items-center gap-1.5">
                    <LinkedinIcon className="w-3 h-3 text-[#D5360C]" />
                    <span className="font-mono text-[9px] font-bold text-[#101010]">gnanesh-gorle</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#101010]/60 group-hover:text-[#D5360C]" />
                </a>

                <a 
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/5 hover:bg-black/10 border border-[#101010]/15 transition-all text-xs group"
                >
                  <div className="flex items-center gap-1.5">
                    <LeetCodeIcon className="w-3 h-3 text-[#D5360C]" />
                    <span className="font-mono text-[9px] font-bold text-[#101010]">LeetCode (400+ Solved)</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#101010]/60 group-hover:text-[#D5360C]" />
                </a>
              </div>
            </div>

            {/* Reverse Bottom Action Prompt */}
            <div className="pt-2 border-t border-[#101010]/15 flex items-center justify-between">
              <span className="text-[8px] font-mono text-[#101010]/60 font-semibold">
                Tap anywhere to flip back
              </span>
              <div className="px-2 py-0.5 rounded-full bg-[#101010] text-[#E6D5BD] text-[8px] font-mono font-bold flex items-center gap-1">
                <span>FLIP BACK</span>
                <span>&larr;</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
