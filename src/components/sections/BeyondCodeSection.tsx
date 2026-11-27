import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, Trophy, Users, Award } from 'lucide-react';

interface CardDetail {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  takeaways: string[];
}

const CARDS_DATA: Record<string, CardDetail> = {
  'public-speaking': {
    id: 'public-speaking',
    title: 'Technical Keynotes & Public Speaking',
    category: 'Public Speaking',
    subtitle: 'Articulating complex distributed systems and AI architecture to diverse audiences.',
    description: 'Delivering technical keynotes, university seminars, and developer workshops on data science and backend engineering. Fostering clarity by deconstructing abstract mathematical principles into accessible computational models.',
    takeaways: [
      'Delivered technical presentations across engineering cohorts and hackathons.',
      'Represented ANITS at inter-collegiate conferences and symposiums.',
      'Active advocacy for open-source contributions and algorithmic problem solving.'
    ]
  },
  'event-organization': {
    id: 'event-organization',
    title: 'National Technical Symposium Organization',
    category: 'Event Organization',
    subtitle: 'Mobilizing 700+ student developers across 24 hours of non-stop innovation.',
    description: 'Directed end-to-end event infrastructure for TECHNOVA: orchestrating stage operations, keynote speaker schedules, real-time jury evaluation pipelines, and 24-hour hackathon logistics.',
    takeaways: [
      'Led event coordination teams for 700+ on-campus participants.',
      'Engineered automated participant registration and evaluation tracking portals.',
      'Curated competitive problem statements aligned with real-world industry challenges.'
    ]
  },
  'leadership': {
    id: 'leadership',
    title: 'Technical Leadership & Mentorship',
    category: 'Leadership',
    subtitle: 'Directing student developers, code reviews, and entrepreneurial tech initiatives.',
    description: 'Serving as Technical Lead at BizVERVE: orchestrating team brainstorming sessions, establishing clean repository practices, mentoring 100+ junior engineers, and architecting production web applications.',
    takeaways: [
      'Mentored 100+ student developers in Python, SQL, and RESTful architectures.',
      'Established high-standard Git workflows, PR reviews, and automated testing.',
      'Spearheaded development of departmental event platforms and digital voting engines.'
    ]
  },
  'community-impact': {
    id: 'community-impact',
    title: 'Community Impact & Sustainability Initiatives',
    category: 'Community Impact',
    subtitle: 'Bridging engineering intellect with grassroots environmental and social service.',
    description: 'Leading collaborative community welfare programs, university green drives, and sustainability campaigns. Instilling a culture where technical acumen is paired with empathetic community stewardship.',
    takeaways: [
      'Organized collegiate environmental awareness and plantation campaigns.',
      'Coordinated technical mentorship workshops for underprivileged learners.',
      'Promoted sustainable lifestyle initiatives across student bodies.'
    ]
  }
};

export const BeyondCodeSection: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<CardDetail | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Public Speaking':
        return <Award className="w-5 h-5 text-[#D5360C]" />;
      case 'Event Organization':
        return <Trophy className="w-5 h-5 text-[#D5360C]" />;
      case 'Leadership':
        return <Users className="w-5 h-5 text-[#D5360C]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#D5360C]" />;
    }
  };

  return (
    <section 
      id="beyond"
      className="relative w-full min-h-screen bg-[#D5360C] flex flex-col justify-center items-center overflow-hidden py-16 sm:py-24 select-none"
      style={{
        backgroundColor: '#D5360C',
        backgroundImage: `
          linear-gradient(to right, rgba(230, 213, 189, 0.22) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(230, 213, 189, 0.22) 1px, transparent 1px)
        `,
        backgroundSize: '46px 46px'
      }}
    >
      {/* 
        MASTER RETINA WORKSPACE (16:9 Aspect Stage)
        Crafted entirely using independent, high-resolution HTML/CSS and SVG elements.
        - Exactly 4 complete Polaroid cards (zero duplicates, zero fragments)
        - Clean central hanging note with binder clip
        - Crisp serif typography with curved calligraphy underline
        - Handcrafted vector doodles (Crown, Rays, Curved Arrow)
        - NO duplicated navigation elements
      */}
      <div className="relative w-full max-w-[1540px] aspect-[16/9] min-h-[720px] sm:min-h-[800px] md:min-h-[860px] lg:min-h-[920px] flex items-center justify-center mx-auto px-2 sm:px-6">
        
        {/* ============================================================== */}
        {/* 1. CENTRAL HANGING PAPER NOTE (WITH BINDER CLIP)                */}
        {/* ============================================================== */}
        <div 
          className="absolute z-20 flex flex-col items-center"
          style={{
            top: '5%',
            left: '50%',
            transform: 'translateX(-50%) rotate(-1.5deg)'
          }}
        >
          {/* Metal Binder Clip */}
          <div className="relative z-30 flex flex-col items-center -mb-2">
            {/* Wire Loops */}
            <div className="w-7 sm:w-8 h-4 border-2 border-[#D8D8D8] rounded-t-sm bg-transparent shadow-sm" />
            {/* Black Metallic Clamp Body */}
            <div className="w-10 sm:w-12 h-4 sm:h-5 bg-[#1C1C1C] rounded-xs shadow-md border border-black/50" />
          </div>

          {/* Paper Note */}
          <div className="w-[160px] sm:w-[195px] md:w-[215px] bg-[#FAF5ED] text-[#1E1E1E] p-3.5 sm:p-4.5 pt-4.5 sm:pt-5.5 rounded-sm shadow-[0_14px_30px_rgba(0,0,0,0.35)] border border-[#E3D9C9] text-center relative">
            <div className="font-serif italic text-base sm:text-lg md:text-xl text-[#1E1E1E] leading-snug font-semibold select-none">
              <div>Leadership</div>
              <div>Events</div>
              <div>Mentorship</div>
              <div className="relative inline-block mt-0.5">
                Impact
                <span className="block h-[2px] w-full bg-[#1E1E1E] mt-1 rounded-full opacity-80" />
              </div>
            </div>

            {/* Subtle paper pin/shadow bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
          </div>

          {/* Curved Arrow Doodle: Curving from note toward Event Organization */}
          <svg 
            className="absolute -right-22 sm:-right-28 top-1/2 w-18 sm:w-24 h-16 sm:h-22 text-[#E6D5BD] pointer-events-none drop-shadow-sm select-none" 
            viewBox="0 0 100 80" 
            fill="none"
          >
            <path d="M 6 52 C 28 14, 65 10, 88 28" stroke="#E6D5BD" strokeWidth="2.8" strokeLinecap="round"/>
            <path d="M 72 16 L 88 28 L 76 40" stroke="#E6D5BD" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>


        {/* ============================================================== */}
        {/* 2. CENTRAL "BEYOND THE CODE" HEADING & CATEGORY SUBTITLE       */}
        {/* ============================================================== */}
        <div 
          className="absolute z-20 text-center flex flex-col items-center pointer-events-none"
          style={{
            top: '51%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        >
          {/* Heading Line with Crown and Rays Doodles */}
          <div className="relative inline-block">
            
            {/* Crown Doodle on Top Left of Heading */}
            <svg 
              className="absolute -left-10 sm:-left-16 -top-6 sm:-top-9 w-9 h-9 sm:w-13 sm:h-13 text-[#E6D5BD] drop-shadow-sm" 
              viewBox="0 0 50 50" 
              fill="none"
            >
              <path d="M 6 36 L 14 14 L 25 26 L 36 14 L 44 36 Z" stroke="#E6D5BD" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <circle cx="6" cy="36" r="2.5" fill="#E6D5BD"/>
              <circle cx="14" cy="14" r="2.5" fill="#E6D5BD"/>
              <circle cx="25" cy="26" r="2.5" fill="#E6D5BD"/>
              <circle cx="36" cy="14" r="2.5" fill="#E6D5BD"/>
              <circle cx="44" cy="36" r="2.5" fill="#E6D5BD"/>
            </svg>

            {/* Master Heading */}
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#E6D5BD] tracking-tight whitespace-nowrap drop-shadow-md font-normal leading-none">
              Beyond <span className="italic font-normal">the</span> Code
            </h2>

            {/* 3 Radiating Rays Doodle on Right of Heading */}
            <svg 
              className="absolute -right-9 sm:-right-14 -top-3 sm:-top-5 w-9 sm:w-12 h-9 sm:h-12 text-[#E6D5BD] drop-shadow-sm" 
              viewBox="0 0 40 40" 
              fill="none"
            >
              <path d="M 6 30 L 16 16 M 14 36 L 24 20 M 24 38 L 32 24" stroke="#E6D5BD" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Smooth Calligraphy Underline */}
          <svg 
            className="w-64 sm:w-96 md:w-[480px] h-5 sm:h-7 mt-1.5 sm:mt-2 text-[#E6D5BD] drop-shadow-sm" 
            viewBox="0 0 500 30" 
            fill="none"
          >
            <path d="M 15 18 Q 250 2 485 14" stroke="#E6D5BD" strokeWidth="3.5" strokeLinecap="round"/>
          </svg>

          {/* Category Subtitle */}
          <div className="font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.25em] text-[#E6D5BD] font-bold uppercase mt-2.5 drop-shadow-sm">
            LEADERSHIP &bull; COMMUNITY &bull; CREATIVE PURSUITS
          </div>
        </div>


        {/* ============================================================== */}
        {/* 3. FOUR INDEPENDENT POLAROID CARDS (EXACTLY 4, ZERO FRAGMENTS) */}
        {/* ============================================================== */}

        {/* --- CARD 1: TOP-LEFT — Public Speaking --- */}
        <div 
          onClick={() => setSelectedCard(CARDS_DATA['public-speaking'])}
          className="absolute z-20 cursor-pointer rounded-2xl group transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 hover:z-40"
          style={{
            left: '2.5%',
            top: '2%',
            width: '30%',
            maxWidth: '440px',
            transform: 'rotate(-4deg)'
          }}
          title="Click to inspect Public Speaking"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setSelectedCard(CARDS_DATA['public-speaking']);
          }}
        >
          {/* Masking Tape */}
          <div 
            className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 w-26 sm:w-32 md:w-36 h-6 sm:h-7 md:h-8 bg-[#EAD8BE]/90 rounded-xs shadow-sm border-t border-b border-black/5 z-30"
            style={{ transform: 'translateX(-50%) rotate(-2deg)' }}
          />

          {/* Polaroid Frame */}
          <div className="w-full bg-[#FAF6EE] text-[#1E1E1E] p-3 sm:p-4 md:p-4.5 pb-4 sm:pb-5 md:pb-6 rounded-2xl shadow-[0_20px_48px_-8px_rgba(0,0,0,0.55),0_8px_18px_rgba(0,0,0,0.35)] border border-[#E8DFD0]">
            {/* Photo Container */}
            <div className="w-full aspect-[1.42/1] rounded-sm overflow-hidden bg-neutral-900 border border-black/15 shadow-inner relative">
              <img 
                src="/assets/beyond/card_public_speaking.png" 
                alt="Public Speaking" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Handwritten Caption */}
            <div className="font-serif italic font-bold text-center text-[#1A1A1A] text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight mt-2 sm:mt-2.5">
              Public Speaking
            </div>
          </div>

          {/* 3 Radiating Lines at top-right of Public Speaking Card */}
          <svg 
            className="absolute -right-7 -top-2 w-7 sm:w-8 h-7 sm:h-8 text-[#E6D5BD] pointer-events-none drop-shadow-sm select-none" 
            viewBox="0 0 35 35" 
            fill="none"
          >
            <path d="M 6 18 L 16 14 M 8 8 L 18 10 M 14 4 L 20 12" stroke="#E6D5BD" strokeWidth="2.4" strokeLinecap="round"/>
          </svg>

          {/* Hand-drawn Triangle Doodle at bottom-right corner of Public Speaking Card */}
          <svg 
            className="absolute -right-5 -bottom-4 w-7 sm:w-8 h-7 sm:h-8 text-[#E6D5BD] pointer-events-none drop-shadow-sm select-none rotate-12" 
            viewBox="0 0 40 40" 
            fill="none"
          >
            <path d="M 8 32 L 20 8 L 32 30 Z" stroke="#E6D5BD" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>


        {/* --- CARD 2: TOP-RIGHT — Event Organization --- */}
        <div 
          onClick={() => setSelectedCard(CARDS_DATA['event-organization'])}
          className="absolute z-20 cursor-pointer rounded-2xl group transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 hover:z-40"
          style={{
            right: '2.5%',
            top: '2.5%',
            width: '30%',
            maxWidth: '440px',
            transform: 'rotate(-3deg)'
          }}
          title="Click to inspect Event Organization"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setSelectedCard(CARDS_DATA['event-organization']);
          }}
        >
          {/* Masking Tape */}
          <div 
            className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 w-26 sm:w-32 md:w-36 h-6 sm:h-7 md:h-8 bg-[#EAD8BE]/90 rounded-xs shadow-sm border-t border-b border-black/5 z-30"
            style={{ transform: 'translateX(-50%) rotate(2deg)' }}
          />

          {/* Polaroid Frame */}
          <div className="w-full bg-[#FAF6EE] text-[#1E1E1E] p-3 sm:p-4 md:p-4.5 pb-4 sm:pb-5 md:pb-6 rounded-2xl shadow-[0_20px_48px_-8px_rgba(0,0,0,0.55),0_8px_18px_rgba(0,0,0,0.35)] border border-[#E8DFD0]">
            <div className="w-full aspect-[1.42/1] rounded-sm overflow-hidden bg-neutral-900 border border-black/15 shadow-inner relative">
              <img 
                src="/assets/beyond/card_event_organization.png" 
                alt="Event Organization" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="font-serif italic font-bold text-center text-[#1A1A1A] text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight mt-2 sm:mt-2.5">
              Event Organization
            </div>
          </div>
        </div>


        {/* --- CARD 3: BOTTOM-LEFT — Leadership --- */}
        <div 
          onClick={() => setSelectedCard(CARDS_DATA['leadership'])}
          className="absolute z-20 cursor-pointer rounded-2xl group transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 hover:z-40"
          style={{
            left: '1.5%',
            bottom: '2%',
            width: '30%',
            maxWidth: '440px',
            transform: 'rotate(5deg)'
          }}
          title="Click to inspect Leadership"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setSelectedCard(CARDS_DATA['leadership']);
          }}
        >
          {/* Masking Tape */}
          <div 
            className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 w-26 sm:w-32 md:w-36 h-6 sm:h-7 md:h-8 bg-[#EAD8BE]/90 rounded-xs shadow-sm border-t border-b border-black/5 z-30"
            style={{ transform: 'translateX(-50%) rotate(-1deg)' }}
          />

          {/* Polaroid Frame */}
          <div className="w-full bg-[#FAF6EE] text-[#1E1E1E] p-3 sm:p-4 md:p-4.5 pb-4 sm:pb-5 md:pb-6 rounded-2xl shadow-[0_20px_48px_-8px_rgba(0,0,0,0.55),0_8px_18px_rgba(0,0,0,0.35)] border border-[#E8DFD0]">
            <div className="w-full aspect-[1.42/1] rounded-sm overflow-hidden bg-neutral-900 border border-black/15 shadow-inner relative">
              <img 
                src="/assets/beyond/card_leadership.png" 
                alt="Leadership" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="font-serif italic font-bold text-center text-[#1A1A1A] text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight mt-2 sm:mt-2.5">
              Leadership
            </div>
          </div>
        </div>


        {/* --- CARD 4: BOTTOM-RIGHT — Community Impact --- */}
        <div 
          onClick={() => setSelectedCard(CARDS_DATA['community-impact'])}
          className="absolute z-20 cursor-pointer rounded-2xl group transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 hover:z-40"
          style={{
            right: '1.5%',
            bottom: '2%',
            width: '30%',
            maxWidth: '440px',
            transform: 'rotate(4deg)'
          }}
          title="Click to inspect Community Impact"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setSelectedCard(CARDS_DATA['community-impact']);
          }}
        >
          {/* Masking Tape */}
          <div 
            className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 w-26 sm:w-32 md:w-36 h-6 sm:h-7 md:h-8 bg-[#EAD8BE]/90 rounded-xs shadow-sm border-t border-b border-black/5 z-30"
            style={{ transform: 'translateX(-50%) rotate(2deg)' }}
          />

          {/* Polaroid Frame */}
          <div className="w-full bg-[#FAF6EE] text-[#1E1E1E] p-3 sm:p-4 md:p-4.5 pb-4 sm:pb-5 md:pb-6 rounded-2xl shadow-[0_20px_48px_-8px_rgba(0,0,0,0.55),0_8px_18px_rgba(0,0,0,0.35)] border border-[#E8DFD0]">
            <div className="w-full aspect-[1.42/1] rounded-sm overflow-hidden bg-neutral-900 border border-black/15 shadow-inner relative">
              <img 
                src="/assets/beyond/card_community_impact.png" 
                alt="Community Impact" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="font-serif italic font-bold text-center text-[#1A1A1A] text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight mt-2 sm:mt-2.5">
              Community Impact
            </div>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 4. EXPANDED DETAIL VIEW ON CARD CLICK                          */}
      {/* ============================================================== */}
      {selectedCard && (
        <div 
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 z-[100] bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-[#FAF6EE] text-[#101010] border-2 border-[#101010] rounded-3xl p-6 sm:p-9 shadow-2xl relative animate-scaleUp overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#101010] text-[#E6D5BD] hover:bg-[#D5360C] hover:text-white transition-colors shadow-md z-20 cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] text-[#E6D5BD] text-xs font-mono font-bold mb-3 shadow-sm">
              {getCategoryIcon(selectedCard.category)}
              <span className="uppercase">{selectedCard.category}</span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#101010] tracking-tight mb-2">
              {selectedCard.title}
            </h3>

            {/* Subtitle */}
            <p className="text-sm font-serif italic text-[#D5360C] mb-5 leading-relaxed font-semibold">
              "{selectedCard.subtitle}"
            </p>

            {/* Summary */}
            <div className="p-4 rounded-xl bg-white/80 border border-[#101010]/15 mb-6 shadow-sm">
              <p className="text-xs sm:text-sm text-[#101010]/90 leading-relaxed font-sans">
                {selectedCard.description}
              </p>
            </div>

            {/* Key Deliverables & Highlights */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#101010]/70 font-bold">
                Key Contributions &amp; Outcomes
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#101010]/85 font-sans">
                {selectedCard.takeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#D5360C] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Close action at bottom */}
            <div className="mt-8 pt-4 border-t border-[#101010]/10 flex justify-end">
              <button
                onClick={() => setSelectedCard(null)}
                className="px-5 py-2 rounded-xl text-xs font-mono font-bold bg-[#101010] text-[#E6D5BD] hover:bg-[#D5360C] transition-colors shadow-sm cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
