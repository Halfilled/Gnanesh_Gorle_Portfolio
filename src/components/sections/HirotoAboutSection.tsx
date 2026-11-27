import React from 'react';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';

interface HirotoAboutSectionProps {
  onClose?: () => void;
  onNavigateNext?: () => void;
  onSetHoverLabel: (label: string | null) => void;
}

export const HirotoAboutSection: React.FC<HirotoAboutSectionProps> = ({
  onClose,
  onSetHoverLabel,
}) => {
  return (
    <section
      id="about"
      className="relative w-full h-[100dvh] max-h-[100dvh] py-5 sm:py-7 px-6 sm:px-10 lg:px-14 bg-[#F7F5EF] text-[#0B0B0A] flex flex-col justify-between overflow-hidden select-none"
    >
      <div className="max-w-[1240px] mx-auto w-full h-full flex flex-col justify-between">
        {/* Top Left Corner: Back to Home Button */}
        {onClose && (
          <div className="pb-2 pt-1 select-none flex items-center justify-between">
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

        {/* Section Title with Image in the Right-Most Place */}
        <div className="pt-1 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#0B0B0A]/15">
          <div className="flex-1 min-w-0 pr-2 lg:pr-6">
            <h1 className="text-[36px] sm:text-[48px] lg:text-[58px] font-bold tracking-tight leading-[0.95] uppercase text-[#174B35]">
              ABOUT ME
            </h1>
            <p className="mt-2 text-[13px] sm:text-[14px] lg:text-[15px] text-[#0B0B0A]/75 font-sans leading-relaxed max-w-[600px]">
              Exploring the foundations of Computer Science, Machine Learning, and Resilient Software Systems.
            </p>
          </div>

          {/* Image Placement (Moved inward/somewhat to the left) */}
          <div
            className="shrink-0 self-center sm:self-auto sm:mr-8 md:mr-16 lg:mr-24 xl:mr-32"
            onMouseEnter={() => onSetHoverLabel('GNANESH GORLE • ANITS')}
            onMouseLeave={() => onSetHoverLabel(null)}
          >
            <div className="p-1.5 sm:p-2 bg-white rounded-2xl border-2 border-[#174B35]/30 shadow-md hover:shadow-lg transition-all duration-300 hover:border-[#174B35]/60 hover:-translate-y-1 w-[125px] h-[125px] sm:w-[155px] sm:h-[155px] lg:w-[185px] lg:h-[185px]">
              <img
                src={`${import.meta.env.BASE_URL}assets/gnanesh_presentation.jpg`}
                alt="Gnanesh Gorle speaking at Anil Neerukonda Institute of Technology & Sciences"
                className="w-full h-full object-cover object-top rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Editorial Narrative with Key Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-2.5 items-center">
          {/* Column 1: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-2 text-[12.5px] sm:text-[13.5px] text-[#0B0B0A]/85 leading-relaxed font-sans">
            <p>
              I am an undergraduate in <strong className="font-semibold text-[#174B35]">Computer Science and Engineering (Data Science)</strong> at Anil Neerukonda Institute of Technology & Sciences, graduating in 2027.
            </p>
            <p>
              My work centers on the synthesis of foundational computation and applied intelligence: building clean backend architectures, analyzing data pipelines, and integrating foundation models into deterministic applications.
            </p>
            <p className="text-[#0B0B0A]/65 text-[12px] sm:text-[12.5px]">
              Whether architecting secure REST services, dissecting competitive programming algorithms across 400+ challenges, or directing national-scale hackathons for 700+ developers, I approach technical systems with precision and architectural integrity.
            </p>
          </div>

          {/* Column 2: Key Facts / Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2.5">
            <dl className="space-y-1.5">
              <div className="border-t border-[#0B0B0A]/15 pt-1.5 flex justify-between items-baseline">
                <dt className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/50">Degree</dt>
                <dd className="text-[12px] font-medium uppercase text-[#0B0B0A]">B.Tech in CSE (Data Science)</dd>
              </div>
              <div className="border-t border-[#0B0B0A]/15 pt-1.5 flex justify-between items-baseline">
                <dt className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/50">Institution</dt>
                <dd className="text-[12px] font-medium uppercase text-[#0B0B0A]">ANITS, Visakhapatnam</dd>
              </div>
              <div className="border-t border-[#0B0B0A]/15 pt-1.5 flex justify-between items-baseline">
                <dt className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/50">Graduation</dt>
                <dd className="text-[12px] font-medium uppercase text-[#0B0B0A]">Expected 2027</dd>
              </div>
              <div className="border-t border-[#0B0B0A]/15 pt-1.5 flex justify-between items-baseline">
                <dt className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/50">Core Strengths</dt>
                <dd className="text-[12px] font-medium uppercase text-[#0B0B0A]">Python, DSA, AI, Databases</dd>
              </div>
            </dl>

            <div className="pt-1 flex flex-wrap gap-4">
              <a
                href="#contact"
                onMouseEnter={() => onSetHoverLabel('GET IN TOUCH')}
                onMouseLeave={() => onSetHoverLabel(null)}
                className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase px-4 py-2 bg-[#0B0B0A] text-[#F7F5EF] hover:bg-[#1B4332] transition-colors rounded-none"
              >
                <span>INITIATE COLLABORATION</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Quantitative Highlights Strip - 4 Solid Green Rubik's-Inspired Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-2 border-t border-[#0B0B0A]/15">
          {/* Box 1: #174B35 */}
          <div
            className="p-3.5 sm:p-4 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[95px] select-none"
            style={{ backgroundColor: '#174B35' }}
          >
            <div className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              400+
            </div>
            <div className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              LeetCode Challenges Mastered
            </div>
          </div>

          {/* Box 2: #236B49 */}
          <div
            className="p-3.5 sm:p-4 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[95px] select-none"
            style={{ backgroundColor: '#236B49' }}
          >
            <div className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              700+
            </div>
            <div className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              Builders Led at TECHNOVA
            </div>
          </div>

          {/* Box 3: #36845B */}
          <div
            className="p-3.5 sm:p-4 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[95px] select-none"
            style={{ backgroundColor: '#36845B' }}
          >
            <div className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              IIT-B
            </div>
            <div className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              National NEC Finalist
            </div>
          </div>

          {/* Box 4: #83C49A */}
          <div
            className="p-3.5 sm:p-4 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[95px] select-none"
            style={{ backgroundColor: '#83C49A' }}
          >
            <div className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              2027
            </div>
            <div className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              CSE (Data Science) Cohort
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
