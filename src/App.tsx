// Portfolio Application Root
import React, { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { Loader } from './components/ui/Loader';
import { HirotoNav } from './components/ui/HirotoNav';
import { HirotoHeroSection } from './components/sections/HirotoHeroSection';
import { HirotoAboutSection } from './components/sections/HirotoAboutSection';
import { HirotoSkillsSection } from './components/sections/HirotoSkillsSection';
import { HirotoProjectsSection } from './components/sections/HirotoProjectsSection';
import { HirotoAchievementsSection } from './components/sections/HirotoAchievementsSection';
import { HirotoEducationSection } from './components/sections/HirotoEducationSection';
import { HirotoContactSection } from './components/sections/HirotoContactSection';
import type { CubeFace } from './components/3d/cubeTypes';

type SectionView = 'about' | 'skills' | 'projects' | 'achievements' | 'education' | 'contact';

const VIEW_CONFIG: Record<
  SectionView,
  {
    face: CubeFace;
    mainMove: { xPercent: number; yPercent: number };
    stageFrom: { xPercent: number; yPercent: number };
  }
> = {
  about: {
    // Right to Left
    face: 'front',
    mainMove: { xPercent: -100, yPercent: 0 },
    stageFrom: { xPercent: 100, yPercent: 0 },
  },
  skills: {
    // Top to Down
    face: 'back',
    mainMove: { xPercent: 0, yPercent: 100 },
    stageFrom: { xPercent: 0, yPercent: -100 },
  },
  projects: {
    // Left to Right
    face: 'bottom',
    mainMove: { xPercent: 100, yPercent: 0 },
    stageFrom: { xPercent: -100, yPercent: 0 },
  },
  achievements: {
    // Bottom to Up
    face: 'right',
    mainMove: { xPercent: 0, yPercent: -100 },
    stageFrom: { xPercent: 0, yPercent: 100 },
  },
  education: {
    // Diagonally from top left to bottom right (and vice versa)
    face: 'top',
    mainMove: { xPercent: 100, yPercent: 100 },
    stageFrom: { xPercent: -100, yPercent: -100 },
  },
  contact: {
    // Diagonally from bottom right to top left (and vice versa)
    face: 'left',
    mainMove: { xPercent: -100, yPercent: -100 },
    stageFrom: { xPercent: 100, yPercent: 100 },
  },
};

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeFace, setActiveFace] = useState<CubeFace>('hero');
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<SectionView | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const mainStageRef = useRef<HTMLDivElement>(null);
  const aboutStageRef = useRef<HTMLDivElement>(null);
  const skillsStageRef = useRef<HTMLDivElement>(null);
  const projectsStageRef = useRef<HTMLDivElement>(null);
  const achievementsStageRef = useRef<HTMLDivElement>(null);
  const educationStageRef = useRef<HTMLDivElement>(null);
  const contactStageRef = useRef<HTMLDivElement>(null);

  // Map section ID to corresponding Cube Face
  const sectionFaceMap: Record<string, CubeFace> = {
    hero: 'hero',
    about: 'front', // Green: ABOUT
    skills: 'back', // Blue: SKILLS
    projects: 'bottom', // Yellow: PROJECTS
    achievements: 'right', // Red: ACHIEVEMENTS
    education: 'top', // White: EDUCATION
    contact: 'left', // Orange: CONTACT
  };

  // Map Cube Face to section ID
  const faceSectionMap: Record<CubeFace, string> = {
    hero: 'hero',
    front: 'about',
    back: 'skills',
    bottom: 'projects',
    right: 'achievements',
    top: 'education',
    left: 'contact',
  };

  // Initialize stage positions outside viewport
  useEffect(() => {
    if (aboutStageRef.current) gsap.set(aboutStageRef.current, { xPercent: 100, yPercent: 0 });
    if (skillsStageRef.current) gsap.set(skillsStageRef.current, { xPercent: 0, yPercent: -100 });
    if (projectsStageRef.current) gsap.set(projectsStageRef.current, { xPercent: -100, yPercent: 0 });
    if (achievementsStageRef.current) gsap.set(achievementsStageRef.current, { xPercent: 0, yPercent: 100 });
    if (educationStageRef.current) gsap.set(educationStageRef.current, { xPercent: -100, yPercent: -100 });
    if (contactStageRef.current) gsap.set(contactStageRef.current, { xPercent: 100, yPercent: 100 });
  }, [loading]);

  // Navigate to section smoothly
  const scrollToSection = useCallback((sectionId: string, face?: CubeFace) => {
    setActiveSection(sectionId);
    if (face) {
      setActiveFace(face);
    } else if (sectionFaceMap[sectionId]) {
      setActiveFace(sectionFaceMap[sectionId]);
    }
  }, []);

  // Directional Slide Transition to open a dedicated section view
  const openSectionView = useCallback(
    (view: SectionView) => {
      if (isAnimating) return;
      if (activeView === view) return;

      setIsAnimating(true);
      const mainStage = mainStageRef.current;
      const stageRefMap = {
        about: aboutStageRef,
        skills: skillsStageRef,
        projects: projectsStageRef,
        achievements: achievementsStageRef,
        education: educationStageRef,
        contact: contactStageRef,
      };
      const targetStage = stageRefMap[view]?.current;

      if (!mainStage || !targetStage) {
        setIsAnimating(false);
        return;
      }

      const config = VIEW_CONFIG[view];

      // Reset scroll positions for clean transition
      window.scrollTo({ top: 0, behavior: 'instant' });
      targetStage.scrollTop = 0;

      // Position target stage at its starting offset
      gsap.set(targetStage, {
        xPercent: config.stageFrom.xPercent,
        yPercent: config.stageFrom.yPercent,
        opacity: 1,
        pointerEvents: 'auto',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setActiveView(view);
          setIsAnimating(false);
          setActiveSection(view);
          setActiveFace(config.face);
        },
      });

      // Animate main homepage layer away
      tl.to(
        mainStage,
        {
          xPercent: config.mainMove.xPercent,
          yPercent: config.mainMove.yPercent,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0
      );

      // Animate target stage into full viewport
      tl.to(
        targetStage,
        {
          xPercent: 0,
          yPercent: 0,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0
      );
    },
    [isAnimating, activeView]
  );

  // Directional Slide Transition to close the dedicated section view back to homepage
  const closeSectionView = useCallback(
    (targetSectionId?: string, targetFace?: CubeFace, onComplete?: () => void) => {
      if (isAnimating || !activeView) return;
      setIsAnimating(true);

      const mainStage = mainStageRef.current;
      const stageRefMap = {
        about: aboutStageRef,
        skills: skillsStageRef,
        projects: projectsStageRef,
        achievements: achievementsStageRef,
        education: educationStageRef,
        contact: contactStageRef,
      };
      const currentStage = stageRefMap[activeView]?.current;

      if (!mainStage) {
        setIsAnimating(false);
        return;
      }

      const config = VIEW_CONFIG[activeView];
      const targetSec = targetSectionId || 'hero';
      const targetF = targetFace || sectionFaceMap[targetSec] || 'hero';

      if (targetSec !== 'hero') {
        const el = document.getElementById(targetSec);
        if (el) {
          window.scrollTo({ top: el.offsetTop, behavior: 'instant' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      setActiveSection(targetSec);
      setActiveFace(targetF);

      const tl = gsap.timeline({
        onComplete: () => {
          if (currentStage) {
            gsap.set(currentStage, {
              opacity: 0,
              pointerEvents: 'none',
              xPercent: config.stageFrom.xPercent,
              yPercent: config.stageFrom.yPercent,
            });
          }
          setActiveView(null);
          setIsAnimating(false);
          if (onComplete) onComplete();
        },
      });

      // Restore main homepage layer back to center
      tl.to(
        mainStage,
        {
          xPercent: 0,
          yPercent: 0,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0
      );

      // Slide current stage back to its origin offset
      if (currentStage) {
        tl.to(
          currentStage,
          {
            xPercent: config.stageFrom.xPercent,
            yPercent: config.stageFrom.yPercent,
            duration: 1.05,
            ease: 'power3.inOut',
          },
          0
        );
      }
    },
    [isAnimating, activeView]
  );

  // Switch between open section views
  const switchSectionView = useCallback(
    (nextView: SectionView) => {
      if (isAnimating) return;
      closeSectionView(undefined, undefined, () => {
        openSectionView(nextView);
      });
    },
    [isAnimating, closeSectionView, openSectionView]
  );

  // Handle direct click on a 3D Cube face
  const handleFaceSelect = useCallback(
    (face: CubeFace) => {
      if (face === 'front') {
        openSectionView('about');
      } else if (face === 'back') {
        openSectionView('skills');
      } else if (face === 'bottom') {
        openSectionView('projects');
      } else if (face === 'right') {
        openSectionView('achievements');
      } else if (face === 'top') {
        openSectionView('education');
      } else if (face === 'left') {
        openSectionView('contact');
      } else {
        const targetSection = faceSectionMap[face];
        if (targetSection) {
          scrollToSection(targetSection, face);
        }
      }
    },
    [openSectionView, scrollToSection]
  );

  // Handle clicking items in the fixed vertical navigation
  const handleNavClick = useCallback(
    (sectionId: string, face: CubeFace) => {
      const isSectionView = (id: string): id is SectionView =>
        id === 'about' || id === 'skills' || id === 'projects' || id === 'achievements' || id === 'education' || id === 'contact';

      if (isSectionView(sectionId)) {
        if (activeView === sectionId) {
          const stageRefMap = {
            about: aboutStageRef,
            skills: skillsStageRef,
            projects: projectsStageRef,
            achievements: achievementsStageRef,
            education: educationStageRef,
            contact: contactStageRef,
          };
          stageRefMap[sectionId]?.current?.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (activeView) {
          switchSectionView(sectionId);
        } else {
          openSectionView(sectionId);
        }
      } else {
        if (activeView) {
          closeSectionView(sectionId, face);
        } else {
          scrollToSection(sectionId, face);
        }
      }
    },
    [activeView, switchSectionView, openSectionView, closeSectionView, scrollToSection]
  );

  // Close active section on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeView && !isAnimating) {
        closeSectionView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView, isAnimating, closeSectionView]);

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <div className="min-h-screen bg-[#F7F5EF] text-[#0B0B0A] relative selection:bg-[#1B4332] selection:text-[#F7F5EF] overflow-x-hidden">
          {/* Fixed Vertical Navigation with Colored Face Dots (always visible and functional) */}
          <HirotoNav
            activeSection={activeView || activeSection}
            onNavigate={handleNavClick}
            onSetHoverLabel={setHoverLabel}
          />

          {/* STAGE 1: Dedicated About Me View (Right to Left - No Scrolling) */}
          <div
            ref={aboutStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-hidden"
            style={{
              opacity: activeView === 'about' ? 1 : 0,
              pointerEvents: activeView === 'about' ? 'auto' : 'none',
              zIndex: activeView === 'about' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'about'}
          >
            <HirotoAboutSection
              onClose={() => closeSectionView()}
              onNavigateNext={() => switchSectionView('skills')}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* STAGE 2: Dedicated Skills View (Top to Down - No Scrolling) */}
          <div
            ref={skillsStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-hidden"
            style={{
              opacity: activeView === 'skills' ? 1 : 0,
              pointerEvents: activeView === 'skills' ? 'auto' : 'none',
              zIndex: activeView === 'skills' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'skills'}
          >
            <HirotoSkillsSection
              onClose={() => closeSectionView()}
              onNavigateNext={() => switchSectionView('projects')}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* STAGE 3: Dedicated Projects View (Left to Right) */}
          <div
            ref={projectsStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-y-auto overflow-x-hidden"
            style={{
              opacity: activeView === 'projects' ? 1 : 0,
              pointerEvents: activeView === 'projects' ? 'auto' : 'none',
              zIndex: activeView === 'projects' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'projects'}
          >
            <HirotoProjectsSection
              onClose={() => closeSectionView()}
              onNavigateNext={() => switchSectionView('achievements')}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* STAGE 4: Dedicated Achievements View (Bottom to Up - with Horizontal Scroll Track) */}
          <div
            ref={achievementsStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-y-auto overflow-x-hidden"
            style={{
              opacity: activeView === 'achievements' ? 1 : 0,
              pointerEvents: activeView === 'achievements' ? 'auto' : 'none',
              zIndex: activeView === 'achievements' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'achievements'}
          >
            <HirotoAchievementsSection
              onClose={() => closeSectionView()}
              onNavigateNext={() => switchSectionView('education')}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* STAGE 5: Dedicated Education View (Diagonal: Top-Left to Bottom-Right) */}
          <div
            ref={educationStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-y-auto overflow-x-hidden"
            style={{
              opacity: activeView === 'education' ? 1 : 0,
              pointerEvents: activeView === 'education' ? 'auto' : 'none',
              zIndex: activeView === 'education' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'education'}
          >
            <HirotoEducationSection
              onClose={() => closeSectionView()}
              onNavigateNext={() => switchSectionView('contact')}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* STAGE 6: Dedicated Contact View (Diagonal: Top-Left to Bottom-Right) */}
          <div
            ref={contactStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#F7F5EF] overflow-y-auto overflow-x-hidden"
            style={{
              opacity: activeView === 'contact' ? 1 : 0,
              pointerEvents: activeView === 'contact' ? 'auto' : 'none',
              zIndex: activeView === 'contact' ? 15 : 5,
              willChange: 'transform',
            }}
            aria-hidden={activeView !== 'contact'}
          >
            <HirotoContactSection
              onClose={() => closeSectionView()}
              onSetHoverLabel={setHoverLabel}
            />
          </div>

          {/* MAIN STAGE (Center Layer): Pure Full-Screen Homepage Layer with 3D Rubik's Cube Hero */}
          <div
            ref={mainStageRef}
            className="relative z-20 w-full h-[100dvh] max-h-[100dvh] bg-[#F7F5EF] overflow-hidden shadow-2xl"
            style={{ willChange: 'transform' }}
          >
            <main className="w-full h-full overflow-hidden">
              {/* Hero Experience with Central Interactive 3D Rubik's Cube */}
              <HirotoHeroSection
                activeFace={activeFace}
                onFaceSelect={handleFaceSelect}
                onSetHoverLabel={setHoverLabel}
                onScrollToNext={() => openSectionView('about')}
              />
            </main>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
