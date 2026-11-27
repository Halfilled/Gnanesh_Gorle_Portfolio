import React, { useState } from 'react';
import { CheckCircle, Search, ArrowRight } from 'lucide-react';

export const CampusGigMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'browse' | 'applied' | 'escrow'>('browse');

  const gigs = [
    { title: "Design Department ML Portal Frontend", stipend: "₹4,500", tag: "Frontend", deadline: "3 Days", applicantCount: 6 },
    { title: "Flask REST API for Attendance Automation", stipend: "₹6,000", tag: "Backend", deadline: "5 Days", applicantCount: 12 },
    { title: "PostgreSQL Database Schema Normalization", stipend: "₹3,500", tag: "Database", deadline: "2 Days", applicantCount: 4 },
  ];

  return (
    <div className="w-full bg-[#101010] rounded-2xl border border-[#E6D5BD]/20 p-4 text-[#E6D5BD] shadow-xl overflow-hidden text-xs">
      {/* Mockup Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#D5360C] text-[#E6D5BD] flex items-center justify-center font-bold">
            CG
          </div>
          <span className="font-bold text-[#E6D5BD] tracking-tight font-serif text-sm">CampusGig Hub</span>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-[#D5360C] font-bold border border-white/15">
            Student Verified
          </span>
        </div>
        
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg border border-white/10 shadow-sm">
          <button 
            onClick={() => setActiveTab('browse')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${activeTab === 'browse' ? 'bg-[#D5360C] text-[#E6D5BD]' : 'text-[#E6D5BD]/70'}`}
          >
            Gigs
          </button>
          <button 
            onClick={() => setActiveTab('applied')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${activeTab === 'applied' ? 'bg-[#D5360C] text-[#E6D5BD]' : 'text-[#E6D5BD]/70'}`}
          >
            My Submissions
          </button>
          <button 
            onClick={() => setActiveTab('escrow')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${activeTab === 'escrow' ? 'bg-[#D5360C] text-[#E6D5BD]' : 'text-[#E6D5BD]/70'}`}
          >
            Escrow
          </button>
        </div>
      </div>

      {/* Main Mockup Body */}
      {activeTab === 'browse' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10 shadow-inner">
            <div className="flex items-center gap-2 text-[#E6D5BD]/60">
              <Search className="w-3 h-3" />
              <span className="text-[10px]">Filter campus opportunities...</span>
            </div>
            <span className="text-[10px] font-mono text-[#D5360C] font-bold">3 Active Openings</span>
          </div>

          <div className="space-y-2">
            {gigs.map((g, idx) => (
              <div 
                key={idx} 
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#D5360C] transition-all group flex items-center justify-between shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#E6D5BD] group-hover:text-[#D5360C] transition-colors">{g.title}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-[#E6D5BD] border border-white/15 font-medium">
                      {g.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-[#E6D5BD]/60">
                    <span className="text-[#D5360C] font-mono font-bold">{g.stipend}</span>
                    <span>Due: {g.deadline}</span>
                    <span>{g.applicantCount} proposals</span>
                  </div>
                </div>

                <button className="px-2.5 py-1 rounded-lg bg-[#D5360C] text-[#E6D5BD] hover:bg-white hover:text-[#101010] text-[10px] font-bold flex items-center gap-1 transition-all">
                  <span>Apply</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'applied' && (
        <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#E6D5BD]">Flask Attendance Service</span>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#D5360C] text-[#E6D5BD] font-bold">
              IN REVIEW
            </span>
          </div>
          <p className="text-[11px] text-[#E6D5BD]/80">
            Employer reviewing submitted PR #14 &amp; Postman API collection.
          </p>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#D5360C] w-3/4 h-full" />
          </div>
          <div className="flex justify-between text-[9px] font-mono text-[#E6D5BD]/60 pt-1 font-medium">
            <span>Milestone 2/3</span>
            <span>Razorpay Escrow Locked: ₹6,000</span>
          </div>
        </div>
      )}

      {activeTab === 'escrow' && (
        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center space-y-2 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-white/10 text-[#D5360C] mx-auto flex items-center justify-center border border-white/15">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="font-bold text-[#E6D5BD] text-xs">Razorpay Escrow Integrated</div>
          <p className="text-[10px] text-[#E6D5BD]/70 max-w-xs mx-auto">
            Campus employers deposit gig funds prior to student commencement. Released upon mutual sign-off.
          </p>
        </div>
      )}

      {/* Footer Banner */}
      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E6D5BD]/60 font-mono">
        <span>PostgreSQL &bull; Render Cloud</span>
        <span className="text-[#D5360C] font-semibold">&bull; Conceptual Mockup</span>
      </div>
    </div>
  );
};
