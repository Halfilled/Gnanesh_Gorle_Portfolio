import React, { useState } from 'react';
import { ExternalLink, X, ChevronLeft, ChevronRight, Layers, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Project } from '../../types';
import { CampusGigMockup } from '../mockups/CampusGigMockup';
import { AppointmentMockup } from '../mockups/AppointmentMockup';
import { SecurityAnalystMockup } from '../mockups/SecurityAnalystMockup';
import { GithubIcon } from '../ui/Icons';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderProjectMockup = (id: string) => {
    switch (id) {
      case 'campusgig':
        return <CampusGigMockup />;
      case 'appointment-system':
        return <AppointmentMockup />;
      case 'ai-security-analyst':
        return <SecurityAnalystMockup />;
      default:
        return null;
    }
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handlePrevProject = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIndex]);
  };

  return (
    <section id="projects" className="py-32 relative bg-[#E6D5BD] text-[#101010] overflow-hidden border-t border-[#101010]/15">
      
      {/* Background Decor */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#D5360C]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading with Editorial Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#101010] border border-[#E6D5BD]/30 mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D5360C]" />
              <span className="text-xs font-mono tracking-widest text-[#E6D5BD] uppercase font-bold">
                Verified Engineering Portfolio
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-[#101010]">
              Selected <span className="italic font-normal text-[#D5360C]">Works.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#101010]/80 max-w-xl mt-3 font-normal">
              High-impact full-stack and AI software solutions engineered with Flask, PostgreSQL, Razorpay, and Gemini AI. Click any card to expand the full architecture.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#101010]/70 font-semibold">
            <span>Scroll Horizontally &rarr;</span>
          </div>
        </div>

        {/* Notice of Illustrative Mockups Accuracy in Soft Black */}
        <div className="mb-8 p-4 rounded-2xl bg-[#101010] border border-[#E6D5BD]/20 flex items-center gap-3 text-xs text-[#E6D5BD]/90 shadow-md">
          <ShieldAlert className="w-4 h-4 text-[#D5360C] shrink-0" />
          <span>
            <strong className="text-[#E6D5BD]">Portfolio Representation Notice:</strong> Project interfaces below are custom interactive mockups engineered to demonstrate verified functional workflows from the candidate's resume.
          </span>
        </div>

        {/* Horizontally Scrolling Showcase Container with Soft Black Cards */}
        <div className="overflow-x-auto pb-6 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-7 no-scrollbar snap-x snap-mandatory">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="w-[88vw] sm:w-[500px] lg:w-[540px] shrink-0 snap-center rounded-3xl bg-[#101010] text-[#E6D5BD] border border-[#E6D5BD]/20 hover:border-[#D5360C] p-7 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between group"
            >
              <div>
                {/* Project Header Meta */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-[#E6D5BD] border border-white/15 font-bold">
                    0{idx + 1} &bull; {project.category}
                  </span>
                  
                  <span className="text-xs font-mono text-[#D5360C] font-bold">
                    Production Deployed
                  </span>
                </div>

                <h3 className="text-3xl font-serif font-bold text-[#E6D5BD] group-hover:text-[#D5360C] transition-colors mb-1">
                  {project.title}
                </h3>
                
                <p className="text-xs font-mono text-[#D5360C] font-semibold mb-3">
                  {project.subtitle}
                </p>

                <p className="text-xs text-[#E6D5BD]/80 leading-relaxed line-clamp-2 mb-6 font-normal">
                  {project.tagline}
                </p>

                {/* Animated Interactive Mockup Window */}
                <div className="mb-6 rounded-2xl overflow-hidden border border-white/10 group-hover:border-[#D5360C] transition-colors shadow-lg">
                  {renderProjectMockup(project.id)}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-white/10 text-[#E6D5BD] border border-white/15 font-medium shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Burnt Orange */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold bg-[#D5360C] text-[#E6D5BD] hover:bg-white hover:text-[#101010] transition-all shadow-md group-hover:shadow-lg hover:scale-[1.02]"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Inspect Architecture &amp; Spec</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/10 border border-white/15 text-[#E6D5BD] hover:text-[#D5360C] hover:border-[#D5360C] transition-all shadow-sm"
                  aria-label="View Code on GitHub"
                  title="View Gnanesh's GitHub Repository"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* EXPANDED PROJECT MODAL PRESENTATION IN SOFT BLACK */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
            <div className="max-w-4xl w-full bg-[#101010] text-[#E6D5BD] rounded-3xl p-6 sm:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto border-2 border-[#D5360C]">
              
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D5360C] flex items-center justify-center font-serif font-bold text-[#E6D5BD] text-xl shadow-sm">
                    {selectedProject.title.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#E6D5BD]">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs font-mono text-[#D5360C] font-semibold">
                      {selectedProject.subtitle} &bull; {selectedProject.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevProject}
                    className="p-2 rounded-xl bg-white/10 border border-white/15 hover:border-[#D5360C] transition-colors shadow-sm"
                    title="Previous Project"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#E6D5BD]" />
                  </button>
                  <button
                    onClick={handleNextProject}
                    className="p-2 rounded-xl bg-white/10 border border-white/15 hover:border-[#D5360C] transition-colors shadow-sm"
                    title="Next Project"
                  >
                    <ChevronRight className="w-4 h-4 text-[#E6D5BD]" />
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-xl bg-white/10 border border-white/15 hover:bg-[#D5360C] hover:text-[#E6D5BD] transition-colors ml-2 shadow-sm"
                    aria-label="Close Project Modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Modal Body */}
              <div className="space-y-8">
                
                {/* 1. Overview, Problem Statement & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D5360C] font-bold">
                      The Problem Context
                    </span>
                    <p className="text-xs sm:text-sm text-[#E6D5BD]/80 leading-relaxed font-normal">
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D5360C] font-bold">
                      Engineered Solution
                    </span>
                    <p className="text-xs sm:text-sm text-[#E6D5BD]/90 leading-relaxed font-normal">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* 2. Interactive Illustrative Mockup */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#E6D5BD]/70 font-semibold">
                      Interactive Architectural Simulation
                    </span>
                    <span className="text-[11px] font-mono text-[#D5360C] font-bold">
                      Live Interactive Controls
                    </span>
                  </div>
                  {renderProjectMockup(selectedProject.id)}
                </div>

                {/* 3. Verified Architecture Workflow Diagram */}
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-widest text-[#D5360C] mb-4 font-bold">
                    Architectural Workflow &amp; Pipeline
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {selectedProject.workflowSteps.map((step, sIdx) => (
                      <div 
                        key={sIdx} 
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 relative overflow-hidden shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-serif font-bold text-[#D5360C]">
                            {step.step}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/10 text-[#E6D5BD] border border-white/15 font-bold">
                            {step.tech}
                          </span>
                        </div>
                        <h5 className="font-bold text-[#E6D5BD] text-xs font-serif">{step.title}</h5>
                        <p className="text-[11px] text-[#E6D5BD]/70 leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Verified Core Features List */}
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-widest text-[#D5360C] mb-3 font-bold">
                    Verified Capabilities &amp; Implementation Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 shadow-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#D5360C] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#E6D5BD]/85 font-normal">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Verified Technology Stack */}
                <div>
                  <h4 className="text-sm font-mono uppercase tracking-widest text-[#D5360C] mb-3 font-bold">
                    Verified Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3.5 py-1 rounded-lg text-xs font-mono bg-white/10 text-[#E6D5BD] border border-white/15 font-medium shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white/10 text-[#E6D5BD] hover:text-[#D5360C] border border-white/15 hover:border-[#D5360C] transition-all shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#D5360C] text-[#E6D5BD] hover:bg-white hover:text-[#101010] transition-colors shadow-sm"
                  >
                    Close Project Details
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
