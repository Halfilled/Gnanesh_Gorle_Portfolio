import React, { useState } from 'react';
import { Mail, Phone, MapPin, FileText, ArrowUpRight, Copy, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setIsSubmitting(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name || 'Website Visitor',
          email: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name || formData.email}`,
          _replyto: formData.email,
          _template: 'table',
        }),
      });

      if (!res.ok) {
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
          formData.subject || `Inquiry from ${formData.name}`
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;
      }
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        formData.subject || `Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-32 relative bg-[#D5360C] text-[#E6D5BD] overflow-hidden border-t border-[#101010]/20">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#E6D5BD]/15 blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-orange-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading with Editorial Typography */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#101010] border border-[#E6D5BD]/30 mb-4 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#D5360C]" />
            <span className="text-xs font-mono tracking-widest text-[#E6D5BD] uppercase font-bold">
              Direct Communication Channel
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-[#E6D5BD] mb-4">
            Have An Idea? <span className="italic font-normal text-[#101010]">Let's Build It.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#E6D5BD]/90 font-normal leading-relaxed">
            Open for software engineering opportunities, AI integrations, or collaborative backend system design. Reach out directly through verified channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Verified Contact Info, All 3 Socials, Resume (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Card in Soft Black */}
            <div className="p-7 rounded-3xl bg-[#101010] text-[#E6D5BD] border border-[#E6D5BD]/20 shadow-2xl space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D5360C] font-bold block">
                Primary Contact
              </span>
              
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D5360C] flex items-center justify-center text-[#E6D5BD] shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#E6D5BD]/60 block font-mono font-medium">Verified Email</span>
                    <a 
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-bold text-[#E6D5BD] hover:text-[#D5360C] transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-white/10 hover:bg-[#D5360C] hover:text-[#E6D5BD] text-[#E6D5BD] transition-all shadow-sm"
                  title="Copy email to clipboard"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-[#D5360C]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
                  <div className="flex items-center gap-2 text-[10px] text-[#E6D5BD]/60 font-mono mb-1 font-medium">
                    <Phone className="w-3.5 h-3.5 text-[#D5360C]" />
                    <span>Telephone</span>
                  </div>
                  <div className="text-xs font-bold text-[#E6D5BD] font-mono">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
                  <div className="flex items-center gap-2 text-[10px] text-[#E6D5BD]/60 font-mono mb-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#D5360C]" />
                    <span>Location</span>
                  </div>
                  <div className="text-xs font-bold text-[#E6D5BD] truncate" title={PERSONAL_INFO.location}>
                    Visakhapatnam, AP
                  </div>
                </div>
              </div>

              {/* Resume Download Feature */}
              <div className="pt-2">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Gnanesh_Gorle_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-[#D5360C] text-[#E6D5BD] font-bold text-xs hover:bg-white hover:text-[#101010] transition-all shadow-xl group border border-[#E6D5BD]/20"
                >
                  <FileText className="w-4 h-4 text-[#E6D5BD] group-hover:text-[#101010]" />
                  <span>Download Verified Resume (PDF)</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* VERIFIED SOCIAL PROFILES in Soft Black */}
            <div className="p-7 rounded-3xl bg-[#101010] text-[#E6D5BD] border border-[#E6D5BD]/20 shadow-2xl space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#E6D5BD]/70 font-bold block">
                Verified Developer Ecosystem Profiles
              </span>

              <div className="space-y-3">
                {/* 1. GitHub */}
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D5360C] transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#E6D5BD] group-hover:text-[#D5360C]">
                      <GithubIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#E6D5BD] block group-hover:text-[#D5360C] transition-colors font-serif text-sm">
                        GitHub Profile
                      </span>
                      <span className="text-[10px] font-mono text-[#E6D5BD]/60">
                        github.com/Gnanesh99
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#E6D5BD]/60 group-hover:text-[#D5360C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {/* 2. LinkedIn */}
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D5360C] transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#E6D5BD] group-hover:text-[#D5360C]">
                      <LinkedinIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#E6D5BD] block group-hover:text-[#D5360C] transition-colors font-serif text-sm">
                        LinkedIn Network
                      </span>
                      <span className="text-[10px] font-mono text-[#E6D5BD]/60">
                        linkedin.com/in/gnanesh-gorle-664a55301
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#E6D5BD]/60 group-hover:text-[#D5360C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {/* 3. LeetCode */}
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D5360C] transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#E6D5BD] group-hover:text-[#D5360C]">
                      <LeetCodeIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#E6D5BD] block group-hover:text-[#D5360C] transition-colors font-serif text-sm">
                        LeetCode Profile (400+ Solved)
                      </span>
                      <span className="text-[10px] font-mono text-[#E6D5BD]/60">
                        leetcode.com/u/Gnanesh99
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#E6D5BD]/60 group-hover:text-[#D5360C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Inquiry Form in Soft Black (Cols 7) */}
          <div className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-[#101010] text-[#E6D5BD] border border-[#E6D5BD]/20 shadow-2xl relative">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#E6D5BD] mb-2">
              Send an Instant Message
            </h3>
            <p className="text-xs sm:text-sm text-[#E6D5BD]/70 mb-6 font-normal">
              Share details about your upcoming project, technical inquiry, or campus recruitment.
            </p>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-white/5 border border-[#D5360C] text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-[#D5360C] text-[#E6D5BD] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-serif font-bold text-[#E6D5BD]">Message Dispatched!</h4>
                <p className="text-xs text-[#E6D5BD]/80 max-w-sm mx-auto">
                  Thank you for reaching out. A confirmation has been triggered and Gnanesh will follow up via email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#E6D5BD]/70 font-semibold">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Chen"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6D5BD] text-xs focus:outline-none focus:border-[#D5360C] transition-colors placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#E6D5BD]/70 font-semibold">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6D5BD] text-xs focus:outline-none focus:border-[#D5360C] transition-colors placeholder:text-white/20"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-[#E6D5BD]/70 font-semibold">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6D5BD] text-xs focus:outline-none focus:border-[#D5360C] transition-colors placeholder:text-white/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-[#E6D5BD]/70 font-semibold">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your goals, requirements, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E6D5BD] text-xs focus:outline-none focus:border-[#D5360C] transition-colors resize-none placeholder:text-white/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#D5360C] hover:bg-white hover:text-[#101010] text-[#E6D5BD] font-bold text-xs transition-all shadow-xl group border border-[#E6D5BD]/20"
                >
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Global Footer in Editorial Tone */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#E6D5BD]/70">
          <div>
            &copy; 2026-2027 Gnanesh Gorle &bull; Crafted with Burnt Orange &amp; Warm Ivory Identity.
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span>ANITS &bull; Visakhapatnam</span>
            <span>All Data Verified via Resume</span>
          </div>
        </div>

      </div>
    </section>
  );
};
