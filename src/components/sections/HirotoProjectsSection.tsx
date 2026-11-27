import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, CheckCircle2, Globe, ExternalLink, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { PROJECTS } from '../../data/portfolioData';

interface HirotoProjectsSectionProps {
  onSetHoverLabel: (label: string | null) => void;
  onClose?: () => void;
  onNavigateNext?: () => void;
}

export const HirotoProjectsSection: React.FC<HirotoProjectsSectionProps> = ({
  onSetHoverLabel,
  onClose,
}) => {
  // Initially, all three rows are yellow (selectedRowIndex is null)
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const detailsRef = useRef<HTMLDivElement>(null);

  const selectedProject = selectedRowIndex !== null ? PROJECTS[selectedRowIndex] : null;

  const handleRowClick = (rowIndex: number) => {
    setSelectedRowIndex(rowIndex);
    setActiveImageIndex(0);
    setActiveStepIndex(0);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handlePrevImage = (e: React.MouseEvent, total: number) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  };

  const handleNextImage = (e: React.MouseEvent, total: number) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen py-16 sm:py-20 px-6 sm:px-10 lg:px-14 bg-[#F7F5EF] text-[#0B0B0A] overflow-x-hidden"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Top Left Corner: Back to Home Button */}
        {onClose && (
          <div className="pb-6 pt-2 select-none flex items-center justify-between">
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

        {/* Highlighted Section Title (Centered) */}
        <div className="pt-2 pb-8 text-center max-w-[840px] mx-auto">
          <h1 className="text-[44px] sm:text-[68px] lg:text-[88px] font-bold tracking-tight leading-[0.95] uppercase text-[#D4A017]">
            PROJECTS
          </h1>
          <p className="mt-4 text-[15px] sm:text-[17px] text-[#0B0B0A]/70 font-sans leading-relaxed">
            Architected solutions addressing high-concurrency workflows, autonomous intelligence, and localized economies.
          </p>
        </div>

        {/* 1. CENTERED YELLOW RUBIK'S CUBELET (3 Horizontal Rows) */}
        <div className="flex flex-col items-center justify-center pt-2 pb-8">
          {/* Yellow Cubelet Face Container */}
          <div className="bg-[#0B0B0A] p-3 sm:p-4 rounded-2xl shadow-2xl border-2 border-black flex flex-col gap-2.5 sm:gap-3 max-w-[620px] w-full">
            {PROJECTS.map((project, rowIdx) => {
              const isSelected = selectedRowIndex === rowIdx;
              return (
                <div
                  key={project.id}
                  onClick={() => handleRowClick(rowIdx)}
                  onMouseEnter={() => onSetHoverLabel(`SELECT: ROW ${rowIdx + 1} (${project.title})`)}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className={`w-full group text-left cursor-pointer transition-all duration-300 p-2 sm:p-2.5 rounded-xl border flex items-center justify-between gap-3 sm:gap-4 ${
                    isSelected
                      ? 'bg-white/10 border-white/40 ring-2 ring-white/50 scale-[1.01]'
                      : 'bg-black/40 border-transparent hover:bg-white/5 hover:border-white/20'
                  }`}
                >
                  {/* Row of 3 Rubik's Cube Blocks */}
                  <div className="flex gap-2 sm:gap-2.5 shrink-0">
                    {[0, 1, 2].map((blockIdx) => (
                      <div
                        key={blockIdx}
                        className="w-12 h-12 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-md sm:rounded-lg transition-all duration-300 flex items-center justify-center select-none"
                        style={{
                          backgroundColor: isSelected ? '#FFFFFF' : '#FFD500',
                          boxShadow: isSelected
                            ? 'inset 0 2px 3px rgba(255,255,255,0.9), inset 0 -3px 4px rgba(0,0,0,0.22), 0 3px 6px rgba(0,0,0,0.25)'
                            : 'inset 0 2px 3px rgba(255,255,255,0.6), inset 0 -3px 4px rgba(0,0,0,0.35), 0 3px 6px rgba(0,0,0,0.25)',
                          border: '1px solid rgba(0,0,0,0.3)',
                        }}
                      >
                        {blockIdx === 1 && (
                          <span
                            className={`text-[9px] sm:text-[10px] font-mono font-bold tracking-widest uppercase transition-colors duration-300 ${
                              isSelected ? 'text-black/60' : 'text-black/45'
                            }`}
                          >
                            ROW 0{rowIdx + 1}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Row Project Label */}
                  <div className="min-w-0 flex-1 pl-2">
                    <div className="text-[10px] font-mono tracking-widest uppercase text-white/50">
                      ROW 0{rowIdx + 1}
                    </div>
                    <div
                      className={`text-[13px] sm:text-[16px] font-bold uppercase truncate transition-colors duration-200 ${
                        isSelected ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      {project.title}
                    </div>
                    <div className="text-[10px] font-mono uppercase mt-0.5">
                      {isSelected ? (
                        <span className="text-[#83C49A] font-semibold">● ACTIVE (WHITE)</span>
                      ) : (
                        <span className="text-white/40">○ CLICK TO SELECT</span>
                      )}
                    </div>
                  </div>

                  {/* Direct Launch Link Button on Cubelet Row */}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      onMouseEnter={() => onSetHoverLabel(`LAUNCH ${project.title}`)}
                      onMouseLeave={() => onSetHoverLabel(null)}
                      className={`px-3 py-1.5 rounded text-[11px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0 ${
                        isSelected
                          ? 'bg-[#1B4332] text-[#83C49A] hover:bg-[#236B49] hover:text-white border border-[#83C49A]/40 shadow-sm'
                          : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white border border-white/20'
                      }`}
                      title={`Visit ${project.title} Live`}
                    >
                      <Globe className="w-3 h-3" />
                      <span className="hidden sm:inline">LIVE DEMO</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. PROJECT DETAILS IN HORIZONTAL RECTANGULAR BOX (BELOW THE CUBELET) */}
        <div ref={detailsRef} className="w-full max-w-[1140px] mx-auto mt-2 scroll-mt-6">
          {selectedProject && (
            <div
              key={selectedProject.id}
              className="bg-[#F4F1EA]/75 border border-[#0B0B0A]/15 p-6 sm:p-8 md:p-10 rounded-2xl shadow-sm transition-all duration-300 animate-fadeIn"
            >
              {/* Centered Header: Title in Middle & Action Links Below */}
              <div className="flex flex-col items-center text-center pb-6 border-b border-[#0B0B0A]/15">
                <span className="text-[11px] font-mono text-[#B7791F] font-bold tracking-widest uppercase px-2.5 py-0.5 bg-white/70 border border-[#B7791F]/30 rounded mb-2">
                  ROW 0{selectedRowIndex! + 1} • {selectedProject.category}
                </span>

                <h2 className="text-[32px] sm:text-[42px] font-bold tracking-tight uppercase text-[#0B0B0A]">
                  {selectedProject.title}
                </h2>

                {/* Primary Action Buttons Centered Directly Below Title */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                  {selectedProject.liveDemo && (
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => onSetHoverLabel(`VISIT ${selectedProject.title.toUpperCase()}`)}
                      onMouseLeave={() => onSetHoverLabel(null)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B4332] text-white text-[11px] font-mono uppercase tracking-wider hover:bg-[#2D6A4F] transition-all rounded-lg shadow-sm focus:outline-none shrink-0 font-semibold cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#83C49A]" />
                      <span>VISIT LIVE DEMO</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => onSetHoverLabel('OPEN GITHUB')}
                    onMouseLeave={() => onSetHoverLabel(null)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B0B0A] text-[#F7F5EF] text-[11px] font-mono uppercase tracking-wider hover:bg-[#1B4332] transition-colors rounded-lg shadow-sm focus:outline-none shrink-0 cursor-pointer"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>SOURCE CODE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 01 / PROBLEM STATEMENT & 02 / PROPOSED SOLUTION */}
              <div className="py-6 border-b border-[#0B0B0A]/15">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* 01 / PROBLEM STATEMENT */}
                  <div className="p-5 bg-white/85 border border-[#B71234]/25 rounded-xl hover:border-[#B71234]/60 transition-all shadow-2xs">
                    <div className="text-[10px] font-mono tracking-widest uppercase text-[#B71234] mb-2 font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#B71234]" />
                      <span>01 / PROBLEM STATEMENT</span>
                    </div>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#0B0B0A]/90 font-sans">
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  {/* 02 / PROPOSED SOLUTION */}
                  <div className="p-5 bg-white/85 border border-[#B7791F]/25 rounded-xl hover:border-[#B7791F]/60 transition-all shadow-2xs">
                    <div className="text-[10px] font-mono tracking-widest uppercase text-[#B7791F] mb-2 font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#B7791F]" />
                      <span>02 / PROPOSED SOLUTION</span>
                    </div>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#0B0B0A]/90 font-sans">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>
              </div>

              {/* 03 / DEVELOPED SOLUTION */}
              <div className="py-6 border-b border-[#0B0B0A]/15">
                <div className="flex items-center justify-between mb-3 text-[11px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1B4332]" />
                    <span className="tracking-widest uppercase text-[#1B4332] font-bold">
                      03 / DEVELOPED SOLUTION
                    </span>
                  </div>
                  {selectedProject.liveDemo && (
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="uppercase text-[#1B4332] hover:underline flex items-center gap-1 font-semibold text-[10px]"
                    >
                      <span>{new URL(selectedProject.liveDemo).hostname}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {/* Architecture Overview */}
                <div className="p-4 sm:p-5 bg-white/85 border border-[#1B4332]/25 rounded-xl shadow-2xs mb-5">
                  <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#0B0B0A]/90 font-sans">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Interactive Screenshot Gallery of the Developed System (Minimized & Proportional) */}
                {selectedProject.images && selectedProject.images.length > 0 && (
                  <div className="max-w-[720px] mx-auto">
                    {/* Main Active Screenshot with Previous/Next Arrows */}
                    <div className="relative group rounded-xl overflow-hidden border border-[#0B0B0A]/15 bg-black/5 shadow-sm">
                      <a
                        href={selectedProject.liveDemo || selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => onSetHoverLabel(`LAUNCH ${selectedProject.title}`)}
                        onMouseLeave={() => onSetHoverLabel(null)}
                        className="block relative cursor-pointer"
                      >
                        <img
                          src={selectedProject.images[activeImageIndex] || selectedProject.images[0]}
                          alt={`${selectedProject.title} preview ${activeImageIndex + 1}`}
                          className="w-full h-[220px] sm:h-[280px] md:h-[320px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-[#0B0B0A]/0 group-hover:bg-[#0B0B0A]/25 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 px-3.5 py-1.5 bg-[#1B4332] text-white font-mono text-[10px] uppercase tracking-wider font-bold rounded-lg shadow-xl flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-[#83C49A]" />
                            <span>LAUNCH LIVE APPLICATION</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </a>

                      {/* Left / Right Nav Arrows */}
                      {selectedProject.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => handlePrevImage(e, selectedProject.images.length)}
                            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-110 shadow-md backdrop-blur-sm z-10 cursor-pointer"
                            aria-label="Previous screenshot"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleNextImage(e, selectedProject.images.length)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-110 shadow-md backdrop-blur-sm z-10 cursor-pointer"
                            aria-label="Next screenshot"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}

                      {/* Image Counter Badge */}
                      <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-black/75 backdrop-blur-sm text-white text-[9px] font-mono uppercase tracking-wider rounded border border-white/20">
                        {activeImageIndex + 1} / {selectedProject.images.length}
                      </div>
                    </div>

                    {/* Centered Thumbnail Row */}
                    <div className="flex justify-center gap-2 pt-2.5 overflow-x-auto no-scrollbar">
                      {selectedProject.images.map((imgUrl, imgIdx) => (
                        <button
                          key={imgIdx}
                          onClick={() => setActiveImageIndex(imgIdx)}
                          className={`relative shrink-0 w-16 h-11 sm:w-20 sm:h-13 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                            activeImageIndex === imgIdx
                              ? 'border-[#1B4332] ring-2 ring-[#1B4332]/40 scale-[1.04]'
                              : 'border-[#0B0B0A]/15 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`Thumbnail ${imgIdx + 1}`}
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 04 / WORK FLOW (FLOWCHART ARCHITECTURE) */}
              <div className="py-6 border-b border-[#0B0B0A]/15">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332]" />
                    <span>04 / WORK FLOW • SYSTEM FLOWCHART</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#1B4332] font-semibold uppercase tracking-wider">
                    END-TO-END EXECUTION PIPELINE
                  </span>
                </div>

                {/* Flowchart Pipeline Diagram */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
                  {selectedProject.workflowSteps.map((ws, i) => {
                    const isLast = i === selectedProject.workflowSteps.length - 1;
                    return (
                      <div key={i} className="flex flex-col md:flex-row items-stretch gap-2">
                        {/* Flowchart Node Box */}
                        <div className="flex-1 p-4 rounded-xl bg-white border border-[#0B0B0A]/15 hover:border-[#1B4332] hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
                          <div>
                            {/* Step Badge & Tech */}
                            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#0B0B0A]/10">
                              <span className="w-6 h-6 rounded-full bg-[#1B4332] text-white text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                                {ws.step}
                              </span>
                              <span className="text-[9px] font-mono text-[#1B4332] font-bold uppercase truncate px-2 py-0.5 rounded bg-[#1B4332]/10">
                                {ws.tech}
                              </span>
                            </div>

                            {/* Node Title */}
                            <h4 className="text-[13px] font-bold uppercase text-[#0B0B0A] leading-snug group-hover:text-[#1B4332] transition-colors">
                              {ws.title}
                            </h4>

                            {/* Description */}
                            <p className="text-[11px] text-[#0B0B0A]/70 mt-1.5 leading-relaxed font-sans">
                              {ws.description}
                            </p>
                          </div>

                          {/* Node Phase Indicator */}
                          <div className="mt-3 pt-2 border-t border-dashed border-[#0B0B0A]/10 flex items-center justify-between text-[9px] font-mono text-[#0B0B0A]/40 uppercase">
                            <span>PHASE 0{i + 1}</span>
                            {isLast ? (
                              <span className="text-[#009B48] font-bold">● COMPLETE</span>
                            ) : (
                              <span>OUTPUT ➔</span>
                            )}
                          </div>
                        </div>

                        {/* Flowchart Connector Arrow */}
                        {!isLast && (
                          <div className="flex md:hidden justify-center my-1 text-[#1B4332]">
                            <ArrowDown className="w-4 h-4 text-[#1B4332]/60" />
                          </div>
                        )}
                        {!isLast && (
                          <div className="hidden md:flex items-center justify-center text-[#1B4332] shrink-0">
                            <ArrowRight className="w-4 h-4 text-[#1B4332]/60 group-hover:text-[#1B4332] group-hover:translate-x-0.5 transition-all" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 05 / CAPABILITIES */}
              <div className="py-6 border-b border-[#0B0B0A]/15">
                <div className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 mb-3 font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332]" />
                  <span>05 / CAPABILITIES & SPECIFICATIONS</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {selectedProject.features.map((feat, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-white/70 border border-[#0B0B0A]/10 flex items-start gap-2 hover:bg-white transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4332] mt-0.5 shrink-0" />
                      <span className="text-[12px] text-[#0B0B0A]/85 font-sans leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 06 / TECH USED */}
              <div className="pt-6">
                <div className="text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 mb-3 font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7791F]" />
                  <span>06 / TECH USED</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, i) => (
                    <span
                      key={i}
                      onMouseEnter={() => onSetHoverLabel(`TECH: ${tech.toUpperCase()}`)}
                      onMouseLeave={() => onSetHoverLabel(null)}
                      className="text-[11px] font-mono uppercase px-3.5 py-1.5 bg-white border border-[#0B0B0A]/15 rounded-lg text-[#0B0B0A] hover:border-[#1B4332] hover:text-[#1B4332] transition-colors shadow-2xs cursor-default font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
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
