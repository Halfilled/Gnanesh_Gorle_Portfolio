import React, { useState } from 'react';
import { ArrowLeft, Award, Trophy, Users, Terminal, CheckCircle2, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolioData';

const INDUSTRY_CREDENTIALS = [
  {
    issuer: 'AMAZON DEV',
    name: 'PostgreSQL for Developers',
    note: 'Relational integrity & optimization',
    hoverLabel: 'CERT: POSTGRESQL',
  },
  {
    issuer: 'CISCO ACADEMY',
    name: 'Python Essentials 1 & 2',
    note: 'Advanced OOP & algorithms',
    hoverLabel: 'CERT: PYTHON',
  },
  {
    issuer: 'CREDLY',
    name: 'MongoDB Certified',
    note: 'Document models & aggregations',
    hoverLabel: 'CERT: MONGODB',
  },
  {
    issuer: 'INDUSTRY',
    name: 'Agentic AI Foundations',
    note: 'Foundation models & autonomous flows',
    hoverLabel: 'CERT: AGENTIC AI',
  },
];

// Rubik's Cube face colors — official WCA standard palette
const CARD_COLORS = [
  { bg: '#B71234', light: '#D92040', dark: '#7E0A20', text: '#fff', face: 'RED' },     // Red face   — IIT Bombay
  { bg: '#009B48', light: '#00C45A', dark: '#006B32', text: '#fff', face: 'GREEN' },   // Green face — TECHNOVA
  { bg: '#3B74A6', light: '#5A94C5', dark: '#26537A', text: '#fff', face: 'BLUE' },    // Diluted Blue — BizVERVE
  { bg: '#FFD500', light: '#FFE033', dark: '#C9A800', text: '#1A1A1A', face: 'YELLOW' }, // Yellow face — LeetCode
];

interface HirotoAchievementsSectionProps {
  onSetHoverLabel: (label: string | null) => void;
  onClose?: () => void;
  onNavigateNext?: () => void;
}

export const HirotoAchievementsSection: React.FC<HirotoAchievementsSectionProps> = ({
  onSetHoverLabel,
  onClose,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const getCategoryIcon = (category: string, cls = 'w-5 h-5') => {
    switch (category) {
      case 'Hackathon':  return <Trophy className={cls} />;
      case 'Leadership': return <Users className={cls} />;
      case 'Competitive':return <Terminal className={cls} />;
      default:           return <Award className={cls} />;
    }
  };

  // Fan rotation angles for each card (left-leaning fan, center spread)
  const fanAngles  = [-22, -7, 7, 22];
  const fanOffsetX = [-110, -36, 36, 110]; // px horizontal spread
  const fanOffsetY = [18, 6, 6, 18];       // px vertical drop at edges

  return (
    <section
      id="achievements"
      className="relative w-full min-h-screen py-14 sm:py-20 px-6 sm:px-10 lg:px-14 bg-[#F7F5EF] text-[#0B0B0A] overflow-x-hidden flex flex-col justify-between"
    >
      <div className="max-w-[1340px] mx-auto w-full">

        {/* Back Button */}
        {onClose && (
          <div className="pb-6 pt-2 select-none">
            <button
              onClick={onClose}
              onMouseEnter={() => onSetHoverLabel('HOME')}
              onMouseLeave={() => onSetHoverLabel(null)}
              className="group inline-flex items-center gap-3 px-4 py-2 border border-[#0B0B0A]/20 hover:border-[#0B0B0A] hover:bg-[#0B0B0A] hover:text-[#F7F5EF] transition-all text-[12px] font-mono tracking-widest uppercase focus:outline-none"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>BACK TO HOME</span>
              <span className="text-[10px] opacity-40 font-mono ml-1">[ESC]</span>
            </button>
          </div>
        )}

        {/* Section Title */}
        <div className="pt-2 pb-6 border-b border-[#0B0B0A]/15">
          <h1 className="text-[44px] sm:text-[68px] lg:text-[88px] font-bold tracking-tight leading-[0.95] uppercase text-[#B71234]">
            ACHIEVEMENTS
          </h1>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#0B0B0A]/70 max-w-[680px] font-sans leading-relaxed">
            Competitive problem solving, national finals, and community leadership.
          </p>
        </div>

        {/* ── MAIN CONTENT: Fan-spread card stage + detail panel ── */}
        <div className="pt-10 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* LEFT: 3D Fan-spread book/card stage */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#B71234]/70 mb-8 self-start font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B71234]" />
              CLICK ANY CARD TO EXPAND
            </p>

            {/* Fan stage — dark platform */}
            <div
              className="relative flex items-end justify-center w-full"
              style={{ height: 320, perspective: '900px' }}
            >
              {/* Subtle dark stage/platform under the cards */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
                style={{
                  width: 420,
                  height: 32,
                  background: 'radial-gradient(ellipse, rgba(11,11,10,0.18) 0%, transparent 75%)',
                }}
              />

              {ACHIEVEMENTS.map((item, idx) => {
                const color = CARD_COLORS[idx % CARD_COLORS.length];
                const isHovered = hoveredIdx === idx;
                const isSelected = selectedIdx === idx;
                const angle  = fanAngles[idx];
                const ofsX   = fanOffsetX[idx];
                const ofsY   = fanOffsetY[idx];

                return (
                  <div
                    key={item.id}
                    className="absolute bottom-8 cursor-pointer"
                    style={{
                      left: `calc(50% + ${ofsX}px)`,
                      transformOrigin: '50% 100%',
                      transform: `
                        translateX(-50%)
                        translateY(${isHovered || isSelected ? -28 : ofsY}px)
                        rotate(${isHovered || isSelected ? angle * 0.3 : angle}deg)
                        scale(${isHovered || isSelected ? 1.08 : 1})
                      `,
                      transition: 'transform 0.38s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, z-index 0s',
                      zIndex: isHovered || isSelected ? 20 : 10 - Math.abs(idx - 1),
                    }}
                    onMouseEnter={() => { setHoveredIdx(idx); onSetHoverLabel(`OPEN: ${item.title.toUpperCase()}`); }}
                    onMouseLeave={() => { setHoveredIdx(null); onSetHoverLabel(null); }}
                    onClick={() => setSelectedIdx(selectedIdx === idx ? null : idx)}
                  >
                    {/* Book / Card face */}
                    <div
                      className="rounded-2xl flex flex-col justify-between overflow-hidden select-none"
                      style={{
                        width: 148,
                        height: 220,
                        background: `linear-gradient(160deg, ${color.light} 0%, ${color.bg} 50%, ${color.dark} 100%)`,
                        boxShadow: isHovered || isSelected
                          ? `0 32px 48px rgba(0,0,0,0.5), 0 8px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.18)`
                          : `0 16px 32px rgba(0,0,0,0.35), 0 4px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.12)`,
                        border: isSelected ? '2.5px solid rgba(255,255,255,0.5)' : '2px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {/* Top portion: index + icon */}
                      <div className="px-4 pt-4 flex items-start justify-between">
                        <span
                          className="text-[11px] font-mono font-bold tracking-widest"
                          style={{ color: 'rgba(255,255,255,0.65)' }}
                        >
                          0{idx + 1}
                        </span>
                        <div style={{ color: 'rgba(255,255,255,0.75)' }}>
                          {getCategoryIcon(item.category, 'w-4 h-4')}
                        </div>
                      </div>

                      {/* Spine accent stripe (left border like a book spine) */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[5px] rounded-l-2xl"
                        style={{ background: 'rgba(0,0,0,0.35)' }}
                      />

                      {/* Bottom portion: title */}
                      <div className="px-4 pb-4">
                        <span
                          className="text-[9px] font-mono tracking-widest uppercase block mb-1"
                          style={{ color: 'rgba(255,255,255,0.5)' }}
                        >
                          {item.organization}
                        </span>
                        <h3
                          className="text-[13px] font-bold uppercase leading-tight"
                          style={{ color: color.text }}
                        >
                          {item.title}
                        </h3>
                        <span
                          className="mt-2 inline-block text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded"
                          style={{ background: 'rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.9)' }}
                        >
                          {item.dateOrMetric}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Card picker dots */}
            <div className="flex items-center gap-3 mt-6">
              {ACHIEVEMENTS.map((_, idx) => {
                const color = CARD_COLORS[idx % CARD_COLORS.length];
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedIdx(selectedIdx === idx ? null : idx)}
                    className="transition-all duration-200 rounded-full border-2"
                    style={{
                      width: selectedIdx === idx ? 28 : 10,
                      height: 10,
                      background: selectedIdx === idx ? color.bg : 'rgba(11,11,10,0.15)',
                      borderColor: selectedIdx === idx ? color.bg : 'transparent',
                    }}
                    aria-label={`Select achievement ${idx + 1}`}
                  />
                );
              })}
            </div>
          </div>

          {/* RIGHT: Detail panel */}
          <div className="lg:col-span-6">
            {selectedIdx !== null ? (() => {
              const item  = ACHIEVEMENTS[selectedIdx];
              const color = CARD_COLORS[selectedIdx % CARD_COLORS.length];
              return (
                <div
                  className="rounded-2xl overflow-hidden border border-[#0B0B0A]/12 shadow-lg"
                  style={{ animation: 'fadeSlideUp 0.3s ease both' }}
                >
                  {/* Coloured header */}
                  <div
                    className="px-7 py-5 flex items-start justify-between"
                    style={{ background: `linear-gradient(130deg, ${color.light}, ${color.dark})` }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="p-2 rounded-xl"
                        style={{ background: 'rgba(0,0,0,0.25)' }}
                      >
                        {getCategoryIcon(item.category, 'w-5 h-5 text-white')}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest uppercase text-white/60 block">
                          VOLUME 0{selectedIdx + 1} • {item.category}
                        </span>
                        <span className="text-[11px] font-mono uppercase text-white/80 font-bold">
                          {item.organization}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-white/20 text-white/90">
                        {item.dateOrMetric}
                      </span>
                      <button
                        onClick={() => setSelectedIdx(null)}
                        className="p-1 rounded-lg bg-black/20 hover:bg-black/40 transition-colors text-white"
                        aria-label="Close"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="bg-[#F4F1EA] px-7 py-6">
                    <h2 className="text-[22px] sm:text-[26px] font-bold uppercase tracking-tight text-[#0B0B0A] leading-tight">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[13.5px] text-[#0B0B0A]/80 leading-relaxed font-sans">
                      {item.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#0B0B0A]/12">
                      <div className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/45 mb-3 font-semibold">
                        IMPACT & MILESTONES
                      </div>
                      <ul className="space-y-2">
                        {item.impactDetails.map((detail, i) => (
                          <li key={i} className="text-[13px] text-[#0B0B0A]/85 flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 mt-0.5 shrink-0"
                              style={{ color: color.bg }}
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })() : (
              /* Empty state prompt */
              <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 rounded-2xl border-2 border-dashed border-[#0B0B0A]/15">
                <div className="text-[36px] mb-3">📖</div>
                <p className="text-[13px] font-mono uppercase tracking-widest text-[#0B0B0A]/40 font-semibold">
                  CLICK A CARD TO VIEW DETAILS
                </p>
                <p className="mt-2 text-[12px] text-[#0B0B0A]/30 font-sans">
                  Select any achievement from the fan on the left
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Verified Industry Credentials */}
        <div className="mt-10 pt-8 border-t border-[#0B0B0A]/15">
          <div className="text-[11px] font-mono text-[#B71234] uppercase tracking-widest mb-6 flex items-center gap-2 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B71234]" />
            <span>VERIFIED INDUSTRY CREDENTIALS & CERTIFICATIONS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRY_CREDENTIALS.map((cred, ci) => (
              <div
                key={ci}
                onMouseEnter={() => onSetHoverLabel(cred.hoverLabel)}
                onMouseLeave={() => onSetHoverLabel(null)}
                className="p-5 border border-[#B71234]/20 bg-white/90 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-[#B71234]"
              >
                <div className="text-[10px] font-mono text-[#B71234] uppercase tracking-wider font-semibold">
                  {cred.issuer}
                </div>
                <div className="text-[13px] font-bold uppercase text-[#0B0B0A] mt-1 leading-snug">
                  {cred.name}
                </div>
                <div className="text-[11px] text-[#0B0B0A]/60 mt-1">
                  {cred.note}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom back button */}
        {onClose && (
          <div className="mt-12 pt-8 border-t border-[#0B0B0A]/15 flex items-center justify-between">
            <button
              onClick={onClose}
              onMouseEnter={() => onSetHoverLabel('RETURN')}
              onMouseLeave={() => onSetHoverLabel(null)}
              className="flex items-center gap-3 text-[12px] font-mono tracking-widest uppercase text-[#0B0B0A]/70 hover:text-[#0B0B0A] transition-colors focus:outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK TO HOME</span>
            </button>
          </div>
        )}
      </div>

      {/* Keyframe for panel entrance */}
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </section>
  );
};
