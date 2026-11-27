import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, CheckCircle, Calendar, Sparkles, ExternalLink, ShieldCheck, ChevronLeft, ChevronRight, Award } from 'lucide-react';

interface AchievementData {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  theme: 'dark' | 'ivory';
  accent: string;
  summary: string;
  edition: string;
  serialCode: string;
  logoType: 'cisco' | 'agentic-ai' | 'mongodb' | 'postgresql' | 'linkedin';
}

const ALL_ACHIEVEMENTS: AchievementData[] = [
  {
    id: 'cisco-python',
    title: 'Python Essentials 1 & 2',
    issuer: 'Cisco Networking Academy',
    date: 'June 2026',
    credentialId: 'CISCO-PY-938217',
    edition: 'Foundational Artifact',
    serialCode: 'NO. 01 / CS-PY',
    skills: ['Python Core', 'Data Structures', 'OOP', 'Algorithm Design'],
    theme: 'dark',
    accent: '#D5360C',
    logoType: 'cisco',
    summary: 'Comprehensive validation of core procedural and object-oriented Python, memory model invariants, complex data structures, and algorithmic efficiency from Cisco Networking Academy.',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI Foundations',
    issuer: 'Industry Credential',
    date: 'Sept 2026',
    credentialId: 'AG-AI-77402',
    edition: 'Autonomous Intelligence',
    serialCode: 'NO. 02 / AG-AI',
    skills: ['Autonomous Agents', 'LLM Tool Calling', 'Prompt Engineering', 'RAG Pipelines'],
    theme: 'ivory',
    accent: '#D5360C',
    logoType: 'agentic-ai',
    summary: 'Professional associate credential covering foundational agentic loops, autonomous task decomposition, multi-agent communication schemas, and tool-augmented reasoning.',
  },
  {
    id: 'mongodb',
    title: 'MongoDB Certification',
    issuer: 'MongoDB / Credly',
    date: 'April 2026',
    credentialId: 'MDB-CRD-55018',
    edition: 'Distributed Document Store',
    serialCode: 'NO. 03 / MDB-DOC',
    skills: ['Aggregation Pipeline', 'Document Modeling', 'Indexing', 'NoSQL Schema'],
    theme: 'dark',
    accent: '#D5360C',
    logoType: 'mongodb',
    summary: 'Certified proficiency in MongoDB document schemas, advanced multi-stage aggregation pipelines, compound indexing strategies, and high-performance NoSQL operations.',
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL for Developers',
    issuer: 'Amazon Web Services',
    date: 'May 2026',
    credentialId: 'AWS-PG-82910',
    edition: 'Relational Architecture',
    serialCode: 'NO. 04 / PG-SQL',
    skills: ['Relational Integrity', 'ACID Transactions', 'Query Optimization', 'Complex Joins'],
    theme: 'ivory',
    accent: '#D5360C',
    logoType: 'postgresql',
    summary: 'Developer certification validating deep relational integrity, ACID transaction management, indexing performance tuning, and complex SQL joins for high-throughput backends.',
  },
  {
    id: 'flask-linkedin',
    title: 'Flask Web Development',
    issuer: 'LinkedIn Learning',
    date: 'March 2026',
    credentialId: 'LNK-FLSK-11029',
    edition: 'Microservices Framework',
    serialCode: 'NO. 05 / FLSK-API',
    skills: ['RESTful APIs', 'Flask Blueprints', 'Jinja2', 'Authentication / JWT'],
    theme: 'dark',
    accent: '#D5360C',
    logoType: 'linkedin',
    summary: 'Production web development certification in microframework architecture: building REST APIs, modular Blueprints, stateless token authentication, and lightweight microservices.',
  },
];

export const AchievementsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<AchievementData | null>(null);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [tiltMap, setTiltMap] = useState<{ [key: number]: { rotateX: number; rotateY: number } }>({});
  const sectionRef = useRef<HTMLElement>(null);

  // Keyboard accessibility: close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  // Subtle interactive studio lighting following cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      sectionEl.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    return () => {
      if (sectionEl) {
        sectionEl.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Card cursor 3D tilt calculation
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Micro tilt within -4 to +4 deg
    const rotateY = ((x - centerX) / centerX) * 4;
    const rotateX = -((y - centerY) / centerY) * 4;
    setTiltMap((prev) => ({ ...prev, [index]: { rotateX, rotateY } }));
  };

  const handleCardMouseLeave = (index: number) => {
    setHoveredCardIndex(null);
    setTiltMap((prev) => ({ ...prev, [index]: { rotateX: 0, rotateY: 0 } }));
  };

  const handleCardClick = (cert: AchievementData, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedCert(cert);
  };

  const handleCloseModal = useCallback((e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setSelectedCert(null);
  }, []);

  // Vector logos matching the brand identity
  const renderLogo = (type: AchievementData['logoType'], isDark: boolean) => {
    switch (type) {
      case 'cisco':
        return (
          <svg viewBox="0 0 72 40" fill="none" className="w-11 h-6 sm:w-13 sm:h-7">
            <rect x="2" y="16" width="4.5" height="18" rx="2.25" fill="#D5360C" />
            <rect x="10" y="8" width="4.5" height="26" rx="2.25" fill={isDark ? '#E6D5BD' : '#101010'} />
            <rect x="18" y="16" width="4.5" height="18" rx="2.25" fill="#D5360C" />
            <rect x="26" y="2" width="4.5" height="32" rx="2.25" fill={isDark ? '#E6D5BD' : '#101010'} />
            <rect x="34" y="16" width="4.5" height="18" rx="2.25" fill="#D5360C" />
            <rect x="42" y="2" width="4.5" height="32" rx="2.25" fill={isDark ? '#E6D5BD' : '#101010'} />
            <rect x="50" y="16" width="4.5" height="18" rx="2.25" fill="#D5360C" />
            <rect x="58" y="8" width="4.5" height="26" rx="2.25" fill={isDark ? '#E6D5BD' : '#101010'} />
            <rect x="66" y="16" width="4.5" height="18" rx="2.25" fill="#D5360C" />
          </svg>
        );

      case 'agentic-ai':
        return (
          <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 sm:w-9 sm:h-9">
            <circle cx="24" cy="24" r="7" fill="#D5360C" />
            <circle cx="24" cy="7" r="4" fill={isDark ? '#E6D5BD' : '#101010'} />
            <circle cx="41" cy="24" r="4" fill={isDark ? '#E6D5BD' : '#101010'} />
            <circle cx="24" cy="41" r="4" fill={isDark ? '#E6D5BD' : '#101010'} />
            <circle cx="7" cy="24" r="4" fill={isDark ? '#E6D5BD' : '#101010'} />
            <line x1="24" y1="11" x2="24" y2="17" stroke="#D5360C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="37" y1="24" x2="31" y2="24" stroke="#D5360C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="24" y1="37" x2="24" y2="31" stroke="#D5360C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="11" y1="24" x2="17" y2="24" stroke="#D5360C" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'mongodb':
        return (
          <svg viewBox="0 0 32 44" fill="none" className="w-6 h-8 sm:w-7 sm:h-9">
            <path
              d="M16 2C16 2 4 13 4 25C4 32.5 9 39 15 41.5V2H16Z"
              fill={isDark ? '#E6D5BD' : '#101010'}
            />
            <path
              d="M16 2C16 2 28 13 28 25C28 32.5 23 39 17 41.5V2H16Z"
              fill="#D5360C"
            />
            <line x1="16" y1="2" x2="16" y2="42" stroke={isDark ? '#101010' : '#E6D5BD'} strokeWidth="1.5" />
          </svg>
        );

      case 'postgresql':
        return (
          <svg viewBox="0 0 46 42" fill="none" className="w-8 h-7 sm:w-9 sm:h-8">
            <path
              d="M12 4C6.5 4 2 8.5 2 14C2 22 7 28 14 30V38H19V28C22 28 25 29 27 31V38H32V30C38 29 44 24 44 18C44 10 36 4 26 4C20 4 15 4 12 4Z"
              fill={isDark ? '#E6D5BD' : '#101010'}
            />
            <path
              d="M14 8C10 8 7 11 7 15C7 20 10 24 15 25C13 21 13 13 14 8Z"
              fill="#D5360C"
            />
            <circle cx="28" cy="12" r="2.5" fill={isDark ? '#101010' : '#E6D5BD'} />
          </svg>
        );

      case 'linkedin':
        return (
          <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7 sm:w-8 sm:h-8">
            <rect width="40" height="40" rx="9" fill={isDark ? '#E6D5BD' : '#101010'} />
            <circle cx="12" cy="12" r="3" fill="#D5360C" />
            <rect x="9" y="17" width="6" height="16" rx="1.5" fill={isDark ? '#101010' : '#E6D5BD'} />
            <path
              d="M20 17H25.5V19.5C26.5 18 28.5 16.5 32 16.5C36 16.5 38 19 38 24V33H32V25C32 23 31 21.5 29 21.5C27 21.5 26 23 26 25V33H20V17Z"
              fill={isDark ? '#101010' : '#E6D5BD'}
            />
          </svg>
        );
    }
  };

  // Card arrangement along diagonal train format (for his 5 verified credentials):
  // Train flows from upper-left down-right across the screen.
  // Each card is facing towards the RIGHT SIDE (rotateY: 26deg, rotateX: 14deg, rotateZ: 0deg).
  // The vertical spines stay strictly upright and parallel in train formation.
  const getTrainPosition = (index: number, total: number) => {
    const progress = total > 1 ? index / (total - 1) : 0;
    // Horizontal start at 8%, ending at 60%
    const leftPct = 8 + progress * 52;
    // Vertical slope stepping downwards from 25% to 49% (train track format)
    const topPct = 25 + progress * 24;
    // Scale steps up from background to foreground
    const scale = 0.90 + progress * 0.16;
    // Z-index increases so each carriage is in front of the previous one
    const zIndex = (index + 1) * 10;

    return { leftPct, topPct, scale, zIndex };
  };

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative w-full min-h-screen py-16 lg:py-20 bg-[#D5360C] text-[#E6D5BD] overflow-hidden flex flex-col justify-between items-center select-none"
    >
      {/* ============================================================== */}
      {/* DISTINCTIVE 3D SCULPTURAL BACKGROUND (BURNT ORANGE TONAL DEPTH) */}
      {/* ============================================================== */}

      {/* 1. Cursor-Responsive Animated Studio Light Aura */}
      <div
        className="absolute pointer-events-none transition-all duration-700 ease-out -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] opacity-45"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          width: '720px',
          height: '720px',
          background: 'radial-gradient(circle, #FA5B2E 0%, #D5360C 45%, transparent 70%)',
        }}
      />

      {/* 2. Abstract Architectural Vault Forms */}
      <div className="absolute -left-20 -top-24 w-[540px] h-[540px] pointer-events-none opacity-25">
        <svg viewBox="0 0 540 540" fill="none" className="w-full h-full">
          <path
            d="M 40 500 C 40 240, 240 40, 500 40"
            stroke="#9E2507"
            strokeWidth="50"
            strokeLinecap="round"
          />
          <path
            d="M 120 500 C 120 280, 280 120, 500 120"
            stroke="#BA2E0A"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 3. Deep Sweeping 3D Sculptural Arches */}
      <div className="absolute -right-28 -bottom-36 w-[680px] h-[780px] pointer-events-none opacity-30">
        <svg viewBox="0 0 680 780" fill="none" className="w-full h-full">
          <ellipse
            cx="480"
            cy="460"
            rx="380"
            ry="420"
            stroke="#7E1C03"
            strokeWidth="64"
          />
          <ellipse
            cx="480"
            cy="460"
            rx="280"
            ry="310"
            stroke="#BA2E0A"
            strokeWidth="32"
          />
        </svg>
      </div>

      {/* 4. Warm Directional Studio Glow behind the Books */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] bg-gradient-to-r from-[#EA481C]/25 via-[#D5360C]/20 to-transparent rounded-full blur-[140px] pointer-events-none" />

      {/* ============================================================== */}
      {/* 1. GIANT BACKGROUND SERIF "ACHIEVEMENTS" (IN PLACE OF "FOLIO")  */}
      {/* ============================================================== */}
      <div className="absolute top-[8%] sm:top-[7%] lg:top-[5%] inset-x-0 flex justify-center items-center pointer-events-none select-none z-0">
        <h2 className="text-[5.5rem] sm:text-[9rem] md:text-[12.5rem] lg:text-[16rem] xl:text-[19rem] font-serif font-normal tracking-[-0.04em] text-[#E6D5BD] leading-none whitespace-nowrap drop-shadow-[0_22px_45px_rgba(0,0,0,0.45)] opacity-95 transition-all duration-700">
          Achievements
        </h2>
      </div>

      {/* ============================================================== */}
      {/* 2. 3D TRAIN FORMAT BOOK STACK (FACING RIGHT SIDE)              */}
      {/* Cards are aligned in train format across the diagonal track,   */}
      {/* standing upright and angled facing rightwards (rotateY: 26deg) */}
      {/* ============================================================== */}
      <div className="relative w-full max-w-[1580px] h-[550px] sm:h-[610px] md:h-[670px] lg:h-[730px] mx-auto z-10 perspective-[1400px] perspective-origin-[50%_35%] hidden md:block mt-8 sm:mt-12">
        {ALL_ACHIEVEMENTS.map((cert, index) => {
          const pos = getTrainPosition(index, ALL_ACHIEVEMENTS.length);
          const isDark = cert.theme === 'dark';
          const isHovered = hoveredCardIndex === index;

          // Micro tilt coordinates based on cursor
          const tilt = tiltMap[index] || { rotateX: 0, rotateY: 0 };

          return (
            <div
              key={cert.id}
              onClick={(e) => handleCardClick(cert, e)}
              onMouseEnter={() => setHoveredCardIndex(index)}
              onMouseMove={(e) => handleCardMouseMove(e, index)}
              onMouseLeave={() => handleCardMouseLeave(index)}
              style={{
                left: `${pos.leftPct}%`,
                top: `${pos.topPct}%`,
                transform: isHovered
                  ? `translateY(-38px) translateZ(110px) rotateX(6deg) rotateY(12deg) rotateZ(0deg) scale(${pos.scale * 1.1})`
                  : `rotateX(${14 + tilt.rotateX}deg) rotateY(${26 + tilt.rotateY}deg) rotateZ(0deg) scale(${pos.scale})`,
                zIndex: isHovered ? 150 : pos.zIndex,
                transformStyle: 'preserve-3d',
              }}
              className="absolute cursor-pointer transition-all duration-500 ease-out group select-none"
              role="button"
              tabIndex={0}
              aria-label={`View ${cert.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
            >
              {/* 3D Top Pages Rim (Visible due to rotateX forward tilt) */}
              <div
                className="absolute -top-3.5 inset-x-0 h-4 bg-[#EDE5D5] border-t border-l border-r border-[#C8BCA6] rounded-t-xs overflow-hidden shadow-sm pointer-events-none"
                style={{
                  transformOrigin: 'bottom',
                  transform: 'rotateX(90deg)',
                  backgroundImage:
                    'repeating-linear-gradient(to right, #D8CEBC 0px, #D8CEBC 1px, #FAF5EA 1px, #FAF5EA 3px)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent" />
              </div>

              {/* 3D Train Hardcover Body (Facing Right Side) */}
              <div
                className={`w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] md:w-[280px] md:h-[280px] lg:w-[310px] lg:h-[310px] xl:w-[330px] xl:h-[330px] aspect-square rounded-xl p-4 sm:p-5 flex flex-col justify-between border-2 transition-all duration-300 relative overflow-hidden ${
                  isDark
                    ? 'bg-[#121212] text-[#E6D5BD] border-[#E6D5BD]/30 group-hover:border-[#E6D5BD] shadow-[16px_22px_40px_rgba(0,0,0,0.7),5px_7px_16px_rgba(0,0,0,0.5)] group-hover:shadow-[22px_32px_55px_rgba(0,0,0,0.85)]'
                    : 'bg-[#FAF5ED] text-[#101010] border-[#101010]/30 group-hover:border-[#101010] shadow-[16px_22px_40px_rgba(0,0,0,0.65),5px_7px_16px_rgba(0,0,0,0.45)] group-hover:shadow-[22px_32px_55px_rgba(0,0,0,0.8)]'
                }`}
              >
                {/* Left Spine Crease */}
                <div
                  className={`absolute left-3 top-0 bottom-0 w-[1.5px] ${
                    isDark
                      ? 'bg-black/80 shadow-[1px_0_1px_rgba(255,255,255,0.1)]'
                      : 'bg-black/20 shadow-[1px_0_1px_rgba(255,255,255,0.4)]'
                  }`}
                />

                {/* Book Cover Header */}
                <div className="pl-1.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${
                        isDark
                          ? 'bg-white/10 text-[#E6D5BD] border border-white/10'
                          : 'bg-[#101010] text-[#E6D5BD]'
                      }`}
                    >
                      Vol. 0{index + 1}
                    </span>

                    {/* Technology / Achievement Logo */}
                    <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                      {renderLogo(cert.logoType, isDark)}
                    </div>
                  </div>

                  <div className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase font-semibold text-[#D5360C]">
                    {cert.issuer}
                  </div>
                </div>

                {/* Main Book Title */}
                <div className="pl-1.5 my-auto">
                  <div className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest opacity-50 mb-1">
                    {cert.edition}
                  </div>
                  <h3
                    className={`text-base sm:text-lg md:text-[19px] lg:text-[22px] font-serif font-bold leading-snug tracking-tight ${
                      isDark ? 'text-[#E6D5BD]' : 'text-[#101010]'
                    }`}
                  >
                    {cert.title}
                  </h3>
                </div>

                {/* Bottom Strip: Date & Inspect Prompt */}
                <div
                  className={`pl-1.5 pt-2.5 border-t flex items-center justify-between text-[10px] sm:text-[11px] font-mono font-medium ${
                    isDark
                      ? 'border-white/15 text-[#E6D5BD]/75'
                      : 'border-black/15 text-[#101010]/75'
                  }`}
                >
                  <span>{cert.date}</span>
                  <span className="text-[#D5360C] font-bold group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                    <span>Inspect</span>
                    <span>&rarr;</span>
                  </span>
                </div>

                {/* Surface Sheen Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Amber Edge Glow */}
                <div className="absolute inset-0 rounded-2xl border border-[#D5360C]/0 group-hover:border-[#D5360C]/60 transition-colors pointer-events-none" />
              </div>
            </div>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* 3. MOBILE & TABLET 3D CAROUSEL STAGE                           */}
      {/* ============================================================== */}
      <div className="w-full relative z-10 px-4 block md:hidden my-8">
        <div className="relative w-full max-w-[300px] sm:max-w-[330px] mx-auto perspective-[1000px]">
          {ALL_ACHIEVEMENTS.map((cert, index) => {
            if (index !== mobileIndex) return null;
            const isDark = cert.theme === 'dark';

            return (
              <div
                key={cert.id}
                onClick={(e) => handleCardClick(cert, e)}
                style={{
                  transform: 'rotateX(8deg) rotateY(-8deg)',
                  transformStyle: 'preserve-3d',
                }}
                className="w-full rounded-2xl cursor-pointer"
              >
                {/* 3D Top Pages Rim */}
                <div
                  className="w-full h-3.5 bg-[#EDE5D5] border-t border-l border-r border-[#C8BCA6] rounded-t-xs"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to right, #D8CEBC 0px, #D8CEBC 1px, #FAF5EA 1px, #FAF5EA 3px)',
                  }}
                />

                <div
                  className={`w-full aspect-square rounded-xl p-5 sm:p-6 flex flex-col justify-between border-2 relative overflow-hidden ${
                    isDark
                      ? 'bg-[#121212] text-[#E6D5BD] border-[#E6D5BD]/30 shadow-2xl'
                      : 'bg-[#FAF5ED] text-[#101010] border-[#101010]/30 shadow-2xl'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-mono uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full ${
                          isDark ? 'bg-white/10 text-[#E6D5BD]' : 'bg-[#101010] text-[#E6D5BD]'
                        }`}
                      >
                        Vol. 0{index + 1} of 0{ALL_ACHIEVEMENTS.length}
                      </span>
                      {renderLogo(cert.logoType, isDark)}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[#D5360C] uppercase tracking-wider">
                      {cert.issuer}
                    </div>
                  </div>

                  <div className="my-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-1">
                      {cert.edition}
                    </div>
                    <h3 className="text-xl font-serif font-bold leading-tight">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-current/15 flex items-center justify-between text-xs font-mono">
                    <span>{cert.date}</span>
                    <span className="text-[#D5360C] font-bold">Tap to Inspect &rarr;</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Navigation Arrows & Indicators */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => setMobileIndex((prev) => (prev > 0 ? prev - 1 : ALL_ACHIEVEMENTS.length - 1))}
            className="p-2.5 rounded-full bg-white/10 text-[#E6D5BD] hover:bg-[#D5360C] transition-colors"
            aria-label="Previous achievement"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5">
            {ALL_ACHIEVEMENTS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === mobileIndex ? 'w-5 bg-[#E6D5BD]' : 'w-1.5 bg-white/20'
                }`}
                aria-label={`Go to item ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setMobileIndex((prev) => (prev < ALL_ACHIEVEMENTS.length - 1 ? prev + 1 : 0))}
            className="p-2.5 rounded-full bg-white/10 text-[#E6D5BD] hover:bg-[#D5360C] transition-colors"
            aria-label="Next achievement"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>


      {/* ============================================================== */}
      {/* 5. REAL WORKING CERTIFICATE DETAIL EXPANSION MODAL             */}
      {/* Appears in front with full verification details                */}
      {/* ============================================================== */}
      {selectedCert && (
        <div 
          onClick={handleCloseModal}
          className="fixed inset-0 z-[100] bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-[#101010] text-[#E6D5BD] border-2 border-[#D5360C] rounded-3xl p-6 sm:p-9 shadow-2xl relative animate-scaleUp overflow-hidden"
          >
            {/* Direct Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-[#E6D5BD] hover:bg-[#D5360C] hover:text-white transition-colors shadow-md z-20 cursor-pointer"
              aria-label="Close certificate dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Meta with Logo */}
            <div className="flex items-center justify-between gap-4 mb-4 pr-10">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#D5360C] text-[#E6D5BD] text-[11px] font-mono font-bold uppercase tracking-wider">
                  Verified Credential
                </span>
                <span className="text-xs font-mono text-[#E6D5BD]/70">
                  {selectedCert.credentialId}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                {renderLogo(selectedCert.logoType, true)}
              </div>
            </div>

            {/* Certificate Title */}
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#E6D5BD] tracking-tight mb-2">
              {selectedCert.title}
            </h3>

            {/* Issuer & Date */}
            <div className="flex items-center gap-3 text-xs font-mono text-[#D5360C] font-semibold mb-6">
              <span>{selectedCert.issuer}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1 text-[#E6D5BD]/70">
                <Calendar className="w-3.5 h-3.5 text-[#D5360C]" />
                {selectedCert.date}
              </span>
            </div>

            {/* Verified Summary */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 mb-6 shadow-sm">
              <p className="text-xs sm:text-sm text-[#E6D5BD]/90 leading-relaxed font-sans">
                {selectedCert.summary}
              </p>
            </div>

            {/* Core Competencies Validated */}
            <div className="space-y-2 mb-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#E6D5BD]/60 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D5360C]" />
                <span>Validated Technical Skills</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedCert.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-[#E6D5BD] text-[#101010] font-bold shadow-sm"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#D5360C]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs font-mono text-[#E6D5BD]/60 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D5360C]" />
                <span>Resume Validated &bull; Gnanesh Gorle</span>
              </span>
              <button
                onClick={handleCloseModal}
                className="px-6 py-2.5 rounded-xl bg-[#D5360C] text-[#E6D5BD] font-sans font-bold text-xs hover:bg-[#E6D5BD] hover:text-[#101010] transition-colors shadow-md cursor-pointer"
              >
                Close Certificate
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
