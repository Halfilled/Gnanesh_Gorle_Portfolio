import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HirotoEducationSectionProps {
  onSetHoverLabel: (label: string | null) => void;
  onClose?: () => void;
  onNavigateNext?: () => void;
}

export const HirotoEducationSection: React.FC<HirotoEducationSectionProps> = ({
  onSetHoverLabel,
  onClose,
}) => {
  return (
    <section
      id="education"
      className="relative w-full min-h-screen py-16 sm:py-24 px-6 sm:px-10 lg:px-14 bg-[#F7F5EF] text-[#0B0B0A] overflow-x-hidden"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Top Left Corner: Back to Home Button */}
        {onClose && (
          <div className="pb-8 pt-2 select-none flex items-center justify-between">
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

        {/* Highlighted Section Title */}
        <div className="pt-2 pb-10">
          <h1 className="text-[44px] sm:text-[68px] lg:text-[88px] font-bold tracking-tight leading-[0.95] uppercase text-[#0B0B0A]">
            EDUCATION
          </h1>
          <p className="mt-4 text-[15px] sm:text-[17px] text-[#0B0B0A]/70 max-w-[760px] font-sans leading-relaxed">
            Rigorous undergraduate studies establishing core theoretical computer science and data intelligence.
          </p>
        </div>

        {/* Primary Education Card */}
        <div className="border border-[#0B0B0A]/15 bg-[#F4F1EA]/60 p-8 sm:p-12 mb-10 rounded-2xl shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-[#0B0B0A]/15">
            <div>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#1B4332] font-semibold">
                BACHELOR OF TECHNOLOGY (B.TECH)
              </span>
              <h3 className="text-[26px] sm:text-[34px] font-bold uppercase tracking-tight text-[#0B0B0A] mt-2">
                Computer Science & Engineering (Data Science)
              </h3>
              <p className="text-[15px] sm:text-[17px] text-[#0B0B0A]/70 mt-1 font-sans">
                Anil Neerukonda Institute of Technology and Sciences (ANITS), Visakhapatnam
              </p>
            </div>
            <div className="text-left lg:text-right">
              <span className="text-[12px] font-mono tracking-wider px-3 py-1 bg-[#0B0B0A] text-[#F7F5EF] uppercase rounded">
                2023 – 2027 (EXPECTED)
              </span>
              <div className="text-[11px] font-mono text-[#0B0B0A]/50 uppercase mt-2">
                FULL-TIME ON-CAMPUS DEGREE
              </div>
            </div>
          </div>

          {/* Academic Highlights & Foundations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#0B0B0A]/50 mb-3 font-semibold">
                CORE THEORETICAL CURRICULUM
              </div>
              <ul className="space-y-2 text-[14px] text-[#0B0B0A]/80">
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0A]/40 shrink-0" />
                  <span>Data Structures & Advanced Algorithmic Analysis</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0A]/40 shrink-0" />
                  <span>Relational Database Management Systems & SQL Querying</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0A]/40 shrink-0" />
                  <span>Operating Systems, Threading, and Memory Models</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0A]/40 shrink-0" />
                  <span>Computer Networks & Communication Layer Architecture</span>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#1B4332] mb-3 font-semibold">
                DATA SCIENCE & AI SPECIALIZATION
              </div>
              <ul className="space-y-2 text-[14px] text-[#0B0B0A]/80">
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] shrink-0" />
                  <span>Statistical Machine Learning & Pattern Classification</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] shrink-0" />
                  <span>Data Mining, Aggregation, and Exploratory Data Analysis</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] shrink-0" />
                  <span>Artificial Intelligence & Neural Network Foundations</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] shrink-0" />
                  <span>Python for Computational Systems & Foundation Model APIs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Collegiate Leadership Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border border-[#0B0B0A]/15 bg-[#F4F1EA]/40 rounded-xl">
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#1B4332] font-semibold">
              COLLEGIATE ROLE
            </div>
            <div className="text-[18px] font-bold uppercase text-[#0B0B0A] mt-1">
              Technical Lead — BizVERVE Innovation Cell
            </div>
            <p className="text-[13px] text-[#0B0B0A]/70 mt-2 font-sans leading-relaxed">
              Supervising developer workshops, mentoring junior engineering cohorts in software design patterns, and directing open-source hackathon tools.
            </p>
          </div>
          <div className="p-6 border border-[#0B0B0A]/15 bg-[#F4F1EA]/40 rounded-xl">
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#1B4332] font-semibold">
              HACKATHON OPERATIONS
            </div>
            <div className="text-[18px] font-bold uppercase text-[#0B0B0A] mt-1">
              Lead Technical Director — TECHNOVA 2k25
            </div>
            <p className="text-[13px] text-[#0B0B0A]/70 mt-2 font-sans leading-relaxed">
              Architecting judging dashboards and submission infrastructure for 700+ student developers competing across 24-hour engineering tracks.
            </p>
          </div>
        </div>

        {/* Bottom Back to Home Button */}
        {onClose && (
          <div className="mt-16 pt-8 border-t border-[#0B0B0A]/15 flex items-center justify-between">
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
    </section>
  );
};
