import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollToTop } from './components/ScrollToTop';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) return;

    // 3D PowerPoint Fall-Over Opposite Side (Floor Rise) Scroll Animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rise-active');
          } else {
            if (entry.boundingClientRect.top > 0) {
              entry.target.classList.remove('rise-active');
            }
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const riseElements = document.querySelectorAll('.scroll-rise');
    riseElements.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      
      {/* Clean Neo-Brutalist Canvas without background dots */}
      <div className="relative min-h-screen bg-[#F4F4F0] text-[#121212] floor-perspective">
        {/* Top Navbar */}
        <Navbar />

        {/* Main Content Sections with reverse floor-rise 3D animation */}
        <main className="relative z-10 w-full overflow-hidden">
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <CredentialsSection />
          <ContactSection />
        </main>

        {/* Floating Back to Top Button for PC */}
        <ScrollToTop />
      </div>
    </>
  );
};

export default App;
