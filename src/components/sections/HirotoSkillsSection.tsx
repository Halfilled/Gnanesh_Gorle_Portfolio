import React, { useState } from 'react';
import { ArrowLeft, Terminal, Cpu, Database } from 'lucide-react';

interface HirotoSkillsSectionProps {
  onSetHoverLabel: (label: string | null) => void;
  onClose?: () => void;
  onNavigateNext?: () => void;
}

interface SkillPillar {
  id: string;
  index: string;
  category: string;
  description: string;
  skills: { name: string; tag: string; level: string; note: string }[];
}

const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'core-cs',
    index: '01',
    category: 'Computer Science & Foundations',
    description: 'Algorithmic rigor, data structures, computational complexity, and clean object-oriented systems.',
    skills: [
      { name: 'Python', tag: 'Core Language', level: 'Advanced', note: 'AsyncIO, OOP, modular architectures, scripting' },
      { name: 'Data Structures & Algorithms', tag: 'Problem Solving', level: '400+ Solved', note: 'DP, Graphs, Trees, Sliding Window, Asymptotics' },
      { name: 'Java & C++', tag: 'System Languages', level: 'Proficient', note: 'Memory awareness, OOP design principles, standard library' },
      { name: 'Database Management Systems', tag: 'Relational Theory', level: 'Certified', note: 'ACID guarantees, indexing strategies, normalization' },
      { name: 'Operating Systems & Networks', tag: 'Systems', level: 'Foundations', note: 'Processes, concurrency, TCP/IP, HTTP/1.1-2 protocols' },
    ],
  },
  {
    id: 'ai-data',
    index: '02',
    category: 'Artificial Intelligence & Data Science',
    description: 'Statistical modeling, predictive algorithms, data processing pipelines, and modern LLM integrations.',
    skills: [
      { name: 'Machine Learning', tag: 'Statistical AI', level: 'Proficient', note: 'Scikit-Learn, regression, classification, clustering' },
      { name: 'Data Analysis & Manipulation', tag: 'Data Science', level: 'Core', note: 'Pandas, NumPy, EDA, exploratory visualizations' },
      { name: 'Generative AI & LLM Systems', tag: 'Foundation Models', level: 'Certified', note: 'Gemini API integration, contextual risk triage, prompts' },
      { name: 'Anomaly & Threat Heuristics', tag: 'Intelligence', level: 'Applied', note: 'Entropy scoring, behavioral pattern recognition' },
    ],
  },
  {
    id: 'software-eng',
    index: '03',
    category: 'Software Engineering & Backend',
    description: 'Stateless REST services, relational database schemas, containerization, and clean Git workflows.',
    skills: [
      { name: 'Flask & Django', tag: 'Backend Frameworks', level: 'Production', note: 'Microservices, RESTful endpoints, ORM layer' },
      { name: 'PostgreSQL & MySQL', tag: 'Databases', level: 'Amazon Certified', note: 'Complex joins, transaction safety, relational schemas' },
      { name: 'REST API Architecture', tag: 'Web Protocols', level: 'Advanced', note: 'JSON serialization, JWT auth, stateless endpoints' },
      { name: 'Git & Version Control', tag: 'Collaboration', level: 'Daily Driver', note: 'Branching strategies, CI/CD integrations, code reviews' },
      { name: 'TypeScript & React', tag: 'Frontend', level: 'Modern Web', note: 'Component lifecycles, Tailwind CSS, 3D Canvas' },
    ],
  },
];

export const HirotoSkillsSection: React.FC<HirotoSkillsSectionProps> = ({
  onSetHoverLabel,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  const getPillarIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Terminal className="w-3.5 h-3.5 text-[#3B74A6]" />;
      case 1:
        return <Cpu className="w-3.5 h-3.5 text-[#3B74A6]" />;
      default:
        return <Database className="w-3.5 h-3.5 text-[#3B74A6]" />;
    }
  };

  return (
    <section
      id="skills"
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

        {/* Section Title */}
        <div className="pt-1 pb-2">
          <h1 className="text-[38px] sm:text-[52px] lg:text-[64px] font-bold tracking-tight leading-[0.95] uppercase text-[#3B74A6]">
            SKILLS
          </h1>
          <p className="mt-1.5 text-[13px] sm:text-[15px] text-[#0B0B0A]/70 max-w-[760px] font-sans leading-relaxed">
            Disciplined competencies spanning foundational computing, intelligent models, and production architecture.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 pb-2.5 border-b border-[#0B0B0A]/15 items-center">
          {SKILL_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.id}
              onClick={() => setActiveTab(idx)}
              onMouseEnter={() => onSetHoverLabel(`VIEW: ${pillar.category.toUpperCase()}`)}
              onMouseLeave={() => onSetHoverLabel(null)}
              className={`text-[11px] sm:text-[12px] font-mono uppercase tracking-wider px-3.5 py-1.5 border rounded-lg transition-all duration-200 focus:outline-none flex items-center gap-2 ${
                activeTab === idx
                  ? 'bg-[#3B74A6] text-white border-[#3B74A6] shadow-xs'
                  : 'bg-white/80 text-[#0B0B0A]/70 border-[#0B0B0A]/15 hover:border-[#3B74A6] hover:text-[#3B74A6]'
              }`}
            >
              {getPillarIcon(idx)}
              <span>{pillar.index} / {pillar.category}</span>
            </button>
          ))}
        </div>

        {/* Active Pillar Description */}
        <div className="py-1">
          <p className="text-[12.5px] sm:text-[13.5px] text-[#0B0B0A]/75 font-sans leading-relaxed line-clamp-1">
            {SKILL_PILLARS[activeTab].description}
          </p>
        </div>

        {/* Compact Responsive Skills Matrix (Zero-Scroll 2-Column Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 py-1.5 border-t border-[#0B0B0A]/15">
          {SKILL_PILLARS[activeTab].skills.map((skill, index) => (
            <div
              key={index}
              onMouseEnter={() => onSetHoverLabel(`SKILL: ${skill.name.toUpperCase()}`)}
              onMouseLeave={() => onSetHoverLabel(null)}
              className="p-3 sm:p-3.5 rounded-xl border border-[#0B0B0A]/12 bg-white/80 hover:bg-white hover:border-[#3B74A6]/50 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#3B74A6] font-bold">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-[13.5px] sm:text-[15px] font-bold text-[#0B0B0A] uppercase tracking-tight">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-[#3B74A6]/10 text-[#3B74A6] font-semibold border border-[#3B74A6]/20">
                  {skill.tag}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between text-[11.5px] sm:text-[12px] text-[#0B0B0A]/70">
                <span className="line-clamp-1">{skill.note}</span>
                <span className="text-[10px] font-mono font-semibold text-[#3B74A6]/80 uppercase shrink-0 ml-2">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Diluted Blue Highlight Boxes */}
        <div className="grid grid-cols-3 gap-3.5 pt-2 border-t border-[#0B0B0A]/15">
          {/* Box 1: #3B74A6 */}
          <div
            className="p-3 sm:p-3.5 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[85px] select-none"
            style={{ backgroundColor: '#3B74A6' }}
          >
            <div className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              14+
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              Core Technologies & Frameworks
            </div>
          </div>

          {/* Box 2: #4E87B8 */}
          <div
            className="p-3 sm:p-3.5 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[85px] select-none"
            style={{ backgroundColor: '#4E87B8' }}
          >
            <div className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              400+
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              Algorithmic Problems Solved
            </div>
          </div>

          {/* Box 3: #689BCA */}
          <div
            className="p-3 sm:p-3.5 rounded-xl border border-black/20 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-2px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.28)] flex flex-col justify-between min-h-[85px] select-none"
            style={{ backgroundColor: '#689BCA' }}
          >
            <div className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#FFFFFF] leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              100%
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#FFFFFF] mt-1.5 leading-snug [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              Full-Stack & Applied ML Production
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
