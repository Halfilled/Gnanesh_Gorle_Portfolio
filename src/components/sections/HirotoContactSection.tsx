import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, ArrowLeft, Loader2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons';

interface HirotoContactSectionProps {
  onSetHoverLabel: (label: string | null) => void;
  onBackToTop?: () => void;
  onClose?: () => void;
  onNavigateNext?: () => void;
}

export const HirotoContactSection: React.FC<HirotoContactSectionProps> = ({
  onSetHoverLabel,
  onBackToTop,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'delivered' | 'activation_needed' | 'fallback'>('delivered');
  const [lastSubmitted, setLastSubmitted] = useState({ name: '', email: '', message: '' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'gnaneshgorle17@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    setIsSubmitting(true);
    const submission = { ...formData };
    setLastSubmitted(submission);

    const mailSubject = `Portfolio Inquiry from ${submission.name || 'Website Visitor'}`;
    const mailBody = `Hi Gnanesh,\n\nName: ${submission.name}\nEmail: ${submission.email}\n\nMessage:\n${submission.message}\n\nSent from your portfolio website.`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/gnaneshgorle17@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: submission.name || 'Website Visitor',
          email: submission.email,
          message: submission.message,
          _subject: mailSubject,
          _replyto: submission.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      const isDelivered = response.ok && (data.success === true || data.success === 'true');

      if (isDelivered) {
        setSubmitStatus('delivered');
        setFormSent(true);
      } else if (data.message && data.message.includes('Activation')) {
        setSubmitStatus('activation_needed');
        window.open(gmailUrl, '_blank') || (window.location.href = mailtoUrl);
        setFormSent(true);
      } else {
        setSubmitStatus('fallback');
        window.open(gmailUrl, '_blank') || (window.location.href = mailtoUrl);
        setFormSent(true);
      }
    } catch {
      setSubmitStatus('fallback');
      window.open(gmailUrl, '_blank') || (window.location.href = mailtoUrl);
      setFormSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen py-16 sm:py-24 px-6 sm:px-10 lg:px-14 bg-[#F7F5EF] text-[#0B0B0A] overflow-x-hidden flex flex-col justify-between"
    >
      <div className="max-w-[1240px] mx-auto w-full">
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
          <h1 className="text-[44px] sm:text-[68px] lg:text-[88px] font-bold tracking-tight leading-[0.95] uppercase text-[#FF5800]">
            CONTACT
          </h1>
          <p className="mt-6 text-[16px] sm:text-[18px] text-[#0B0B0A]/70 max-w-[760px] font-sans leading-relaxed">
            Let&apos;s build something intelligent, high-performing, and enduring.
          </p>
        </div>

        {/* Main Contact Grid (Editorial style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8 pb-20 border-t border-[#0B0B0A]/15">
          {/* Left Column: Direct Inquiries */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#0B0B0A]/50 mb-3">
                PRIMARY COMMUNICATION CHANNEL
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={`mailto:${email}`}
                  onMouseEnter={() => onSetHoverLabel('EMAIL ME')}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className="text-[20px] sm:text-[26px] font-mono font-medium tracking-tight text-[#0B0B0A] hover:text-[#1B4332] transition-colors border-b-2 border-[#0B0B0A]/20 hover:border-[#1B4332]"
                >
                  {email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 border border-[#0B0B0A]/20 hover:bg-[#0B0B0A] hover:text-[#F7F5EF] transition-colors"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-[#1B4332]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && (
                <div className="text-[11px] font-mono text-[#1B4332] mt-2 tracking-wider uppercase">
                  ✓ Email address copied to clipboard
                </div>
              )}
            </div>

            {/* Social Links matching Hiroto's link list */}
            <div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#0B0B0A]/50 mb-4">
                DIGITAL PROFILES & NETWORKS
              </div>
              <div className="space-y-3">
                <a
                  href="https://www.linkedin.com/in/gnanesh-gorle-664a55301/"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => onSetHoverLabel('LINKEDIN')}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className="group flex items-center justify-between p-4 border border-[#0B0B0A]/15 hover:border-[#0B0B0A] hover:bg-[#F4F1EA] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-4 h-4 text-[#0B0B0A]/60 group-hover:text-[#0B0B0A]" />
                    <span className="text-[14px] font-mono uppercase tracking-wider font-medium">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B0B0A]/40 group-hover:text-[#0B0B0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="https://github.com/Gnanesh99"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => onSetHoverLabel('GITHUB')}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className="group flex items-center justify-between p-4 border border-[#0B0B0A]/15 hover:border-[#0B0B0A] hover:bg-[#F4F1EA] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-[#0B0B0A]/60 group-hover:text-[#0B0B0A]" />
                    <span className="text-[14px] font-mono uppercase tracking-wider font-medium">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B0B0A]/40 group-hover:text-[#0B0B0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="https://leetcode.com/u/Gnanesh99/"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => onSetHoverLabel('LEETCODE')}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className="group flex items-center justify-between p-4 border border-[#0B0B0A]/15 hover:border-[#0B0B0A] hover:bg-[#F4F1EA] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <LeetCodeIcon className="w-4 h-4 text-[#0B0B0A]/60 group-hover:text-[#0B0B0A]" />
                    <span className="text-[14px] font-mono uppercase tracking-wider font-medium">LeetCode (400+ Solved)</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0B0B0A]/40 group-hover:text-[#0B0B0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Editorial Message Composer */}
          <div className="lg:col-span-6 border border-[#0B0B0A]/15 bg-[#F4F1EA]/60 p-6 sm:p-8">
            <div className="text-[11px] font-mono tracking-widest uppercase text-[#0B0B0A]/50 mb-6">
              TRANSMIT A DIRECT INQUIRY
            </div>

            {formSent ? (
              <div className="py-8 text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-[#1B4332]/10 text-[#1B4332] flex items-center justify-center mx-auto text-[20px] font-bold">
                  ✓
                </div>
                <div className="text-[19px] font-bold uppercase text-[#0B0B0A] tracking-tight">
                  {submitStatus === 'delivered'
                    ? 'Message Delivered to Gnanesh'
                    : 'Dispatching to Gnanesh\'s Inbox'}
                </div>
                <p className="text-[13px] text-[#0B0B0A]/75 max-w-[400px] mx-auto font-sans leading-relaxed">
                  {submitStatus === 'delivered' ? (
                    <>Your message was successfully received and sent to <strong>gnaneshgorle17@gmail.com</strong>.</>
                  ) : (
                    <>Your message was generated for <strong>gnaneshgorle17@gmail.com</strong>. Click below to verify or transmit directly via Gmail right now.</>
                  )}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
                      `Portfolio Inquiry from ${lastSubmitted.name || 'Visitor'}`
                    )}&body=${encodeURIComponent(
                      `Hi Gnanesh,\n\nName: ${lastSubmitted.name}\nEmail: ${lastSubmitted.email}\n\nMessage:\n${lastSubmitted.message}\n\nSent from your portfolio website.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase px-3.5 py-2 bg-[#B71234] text-white hover:bg-[#8F0D28] transition-colors"
                  >
                    <span>COMPOSE IN GMAIL ↗</span>
                  </a>

                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${lastSubmitted.name || 'Visitor'}`
                    )}&body=${encodeURIComponent(
                      `Name: ${lastSubmitted.name}\nEmail: ${lastSubmitted.email}\n\nMessage:\n${lastSubmitted.message}`
                    )}`}
                    className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase px-3.5 py-2 bg-[#0B0B0A] text-[#F7F5EF] hover:bg-[#1B4332] transition-colors"
                  >
                    <span>OPEN IN MAIL APP ↗</span>
                  </a>

                  <button
                    onClick={() => {
                      setFormSent(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="text-[11px] font-mono tracking-widest uppercase px-3.5 py-2 border border-[#0B0B0A]/20 hover:bg-[#0B0B0A] hover:text-[#F7F5EF] transition-colors"
                  >
                    [ SEND ANOTHER NOTE ]
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Chen"
                    className="w-full px-3 py-2.5 bg-white border border-[#0B0B0A]/15 text-[14px] font-sans focus:outline-none focus:border-[#0B0B0A]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-2.5 bg-white border border-[#0B0B0A]/15 text-[14px] font-sans focus:outline-none focus:border-[#0B0B0A]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-[#0B0B0A]/60 mb-1">
                    Message / Collaboration Inquiry
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Discuss an opportunity, project, or technical initiative..."
                    className="w-full px-3 py-2.5 bg-white border border-[#0B0B0A]/15 text-[14px] font-sans focus:outline-none focus:border-[#0B0B0A] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseEnter={() => onSetHoverLabel('TRANSMIT')}
                  onMouseLeave={() => onSetHoverLabel(null)}
                  className={`w-full py-3.5 bg-[#0B0B0A] text-[#F7F5EF] text-[12px] font-mono tracking-widest uppercase hover:bg-[#1B4332] transition-colors flex items-center justify-center gap-2 ${
                    isSubmitting ? 'opacity-70 cursor-wait' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#F7F5EF]" />
                      <span>TRANSMITTING MESSAGE...</span>
                    </>
                  ) : (
                    <span>TRANSMIT MESSAGE DIRECTLY</span>
                  )}
                </button>

                {/* Direct 1-Click Compose in Gmail alternative */}
                <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-[#0B0B0A]/60 border-t border-[#0B0B0A]/10 mt-3 pt-3">
                  <span>PREFER SENDING VIA GMAIL?</span>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
                      formData.name ? `Portfolio Inquiry from ${formData.name}` : 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      formData.message ? `Hi Gnanesh,\n\n${formData.message}` : 'Hi Gnanesh,\n\n'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#B71234] font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>OPEN GMAIL COMPOSE ↗</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer Strip matching Hiroto */}
      <div className="max-w-[1240px] mx-auto w-full pt-8 border-t border-[#0B0B0A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#0B0B0A]/50 uppercase tracking-widest">
        <div>
          © 2026 GNANESH GORLE — ALL RIGHTS RESERVED
        </div>

        {onClose ? (
          <button
            onClick={onClose}
            onMouseEnter={() => onSetHoverLabel('HOME')}
            onMouseLeave={() => onSetHoverLabel(null)}
            className="hover:text-[#0B0B0A] transition-colors focus:outline-none flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>[ RETURN TO HOME ]</span>
          </button>
        ) : (
          onBackToTop && (
            <button
              onClick={onBackToTop}
              onMouseEnter={() => onSetHoverLabel('TOP')}
              onMouseLeave={() => onSetHoverLabel(null)}
              className="hover:text-[#0B0B0A] transition-colors focus:outline-none"
            >
              [ BACK TO TOP ↑ ]
            </button>
          )
        )}
      </div>
    </section>
  );
};
