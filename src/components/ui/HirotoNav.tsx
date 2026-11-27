import React from 'react';
import type { CubeFace } from '../3d/cubeTypes';

interface HirotoNavProps {
  activeSection: string;
  onNavigate: (sectionId: string, face: CubeFace) => void;
  onSetHoverLabel: (label: string | null) => void;
}

interface NavItem {
  id: string;
  index: string;
  label: string;
  face: CubeFace;
  colorDot: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', index: '01', label: 'About Me', face: 'front', colorDot: '#009B48' },
  { id: 'skills', index: '02', label: 'Skills', face: 'back', colorDot: '#0046AD' },
  { id: 'projects', index: '03', label: 'Projects', face: 'bottom', colorDot: '#FFD500' },
  { id: 'achievements', index: '04', label: 'Achievements', face: 'right', colorDot: '#B71234' },
  { id: 'education', index: '05', label: 'Education', face: 'top', colorDot: '#FFFFFF' },
  { id: 'contact', index: '06', label: 'Contact', face: 'left', colorDot: '#FF5800' },
];

export const HirotoNav: React.FC<HirotoNavProps> = ({
  activeSection,
  onNavigate,
  onSetHoverLabel,
}) => {
  return (
    <nav
      className="fixed top-6 right-6 sm:right-10 lg:right-14 z-50 flex flex-col items-end gap-1.5 select-none pointer-events-auto"
      aria-label="Portfolio primary navigation"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id, item.face)}
            onMouseEnter={() => onSetHoverLabel(`FACE: ${item.label.toUpperCase()}`)}
            onMouseLeave={() => onSetHoverLabel(null)}
            className={`group flex items-center justify-end gap-2.5 py-1 px-1.5 text-right transition-all duration-200 focus:outline-none ${
              isActive
                ? 'text-[#0B0B0A] font-semibold -translate-x-1.5'
                : 'text-[#0B0B0A]/55 hover:text-[#0B0B0A] hover:-translate-x-1'
            }`}
          >
            {/* Minimal section label & index */}
            <span className="text-[10px] font-mono tracking-widest text-[#0B0B0A]/40 group-hover:text-[#0B0B0A]/70 transition-colors">
              {item.index}
            </span>
            <span className="text-[12px] sm:text-[13px] font-medium tracking-[0.045em] uppercase">
              {item.label}
            </span>

            {/* Rubik's cube face indicator dot */}
            <span
              className={`w-2 h-2 rounded-full border border-[#0B0B0A]/30 transition-all duration-200 ${
                isActive ? 'scale-125 ring-2 ring-[#0B0B0A]/20' : 'opacity-60 group-hover:opacity-100'
              }`}
              style={{ backgroundColor: item.colorDot }}
              title={`Face: ${item.face}`}
            />
          </button>
        );
      })}
    </nav>
  );
};
