import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = id === 'home' ? 0 : -65;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Exactly the 6 sections requested by the user
  const navItems = [
    { id: 'home', label: 'Home', target: 'home', isActive: activeSection === 'home' },
    { id: 'skills', label: 'Skills', target: 'skills', isActive: activeSection === 'skills' },
    { id: 'projects', label: 'Projects', target: 'projects', isActive: activeSection === 'projects' },
    { id: 'beyond', label: 'Beyond the Code', target: 'beyond', isActive: activeSection === 'beyond' },
    { id: 'achievements', label: 'Achievements', target: 'achievements', isActive: activeSection === 'achievements' },
    { id: 'contact', label: 'Connect', target: 'contact', isActive: activeSection === 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'py-3 bg-[#101010]/95 backdrop-blur-md border-b border-[#E6D5BD]/20 shadow-xl' 
          : 'py-4 sm:py-5 bg-gradient-to-b from-[#101010]/40 via-[#D5360C]/20 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Left: GNANESH • Logo/Brand */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 text-left font-sans font-black text-sm sm:text-base tracking-[0.25em] text-[#E6D5BD] uppercase hover:opacity-85 transition-opacity focus:outline-none"
            title="Gnanesh Gorle | Home"
          >
            <span>GNANESH</span>
            <span className="w-2 h-2 rounded-full bg-[#E6D5BD] inline-block shadow-sm" />
          </button>

          {/* Centre: Complete 6-item Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.target)}
                className={`relative py-1 text-xs xl:text-sm font-semibold tracking-wider transition-all duration-200 focus:outline-none ${
                  item.isActive 
                    ? 'text-[#E6D5BD] font-bold' 
                    : 'text-[#E6D5BD]/80 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {/* Active Indicator Underline */}
                {item.isActive && (
                  <span className="w-full h-[2px] bg-[#E6D5BD] absolute left-0 -bottom-1 rounded-full animate-fadeIn shadow-sm" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action: Resume + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Gnanesh_Gorle_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium text-[#101010] bg-[#E6D5BD] hover:bg-white transition-all shadow-sm"
              title="Download Verified Resume"
            >
              <FileText className="w-3.5 h-3.5 text-[#D5360C]" />
              <span>Resume</span>
            </a>

            {/* Hamburger Button for Tablets & Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#E6D5BD] hover:opacity-80 focus:outline-none transition-opacity"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#E6D5BD]" />
              ) : (
                <div className="w-6 h-4 flex flex-col justify-between items-end">
                  <span className="w-6 h-[2px] bg-[#E6D5BD] rounded-full" />
                  <span className="w-4 h-[2px] bg-[#E6D5BD] rounded-full" />
                  <span className="w-6 h-[2px] bg-[#E6D5BD] rounded-full" />
                </div>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Slide-Down Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#101010] text-[#E6D5BD] border-b border-[#E6D5BD]/20 px-6 py-7 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-mono tracking-widest text-[#E6D5BD]/60 uppercase">
                PORTFOLIO NAVIGATION
              </span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-mono text-[#D5360C] font-bold"
              >
                CLOSE
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.target)}
                  className={`text-left text-sm font-semibold tracking-wider transition-colors py-1 flex items-center justify-between ${
                    item.isActive ? 'text-[#D5360C] font-bold' : 'text-[#E6D5BD] hover:text-[#D5360C]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#D5360C]" />}
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Gnanesh_Gorle_Resume.pdf"
                className="w-full text-center py-2.5 rounded-xl text-xs font-mono font-medium text-[#101010] bg-[#E6D5BD] hover:bg-white transition-all shadow-sm"
              >
                Download Verified Resume (PDF)
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full text-center py-2.5 rounded-xl text-xs font-semibold bg-[#D5360C] text-[#E6D5BD] hover:bg-white hover:text-[#101010] transition-all shadow-md"
              >
                Connect With Gnanesh
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
