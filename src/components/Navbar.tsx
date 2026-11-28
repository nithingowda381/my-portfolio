import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ResumeViewerModal } from './ResumeViewerModal';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4F4F0]/95 backdrop-blur-md border-b-2 border-[#121212] py-3 sm:py-3.5 shadow-[0_4px_0_#121212]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Mobile Bar (< md) */}
        <div className="flex md:hidden items-center justify-between">
          <a
            href="#hero"
            className="font-mono text-sm font-black text-[#121212] tracking-wider uppercase"
          >
            NITHIN GOWDA M S
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="uiverse-btn py-1.5 px-3 text-xs font-black uppercase"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? 'CLOSE ✕' : 'MENU ☰'}
          </button>
        </div>

        {/* Desktop Navigation Items (>= md) */}
        <div className="hidden md:flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm font-black">
          
          <a
            href="#projects"
            className="nav-link-btn"
          >
            PROJECTS
          </a>

          <a
            href="#experience"
            className="nav-link-btn"
          >
            EXPERIENCE
          </a>

          <a
            href="#stack"
            className="nav-link-btn"
          >
            STACK
          </a>

          <a
            href="#certificates"
            className="nav-link-btn"
          >
            CERTIFICATES
          </a>

          <a
            href="#contact"
            className="nav-link-btn"
          >
            CONTACT
          </a>

          {/* GitHub Icon */}
          <a
            href={PORTFOLIO_DATA.hero.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="nav-icon-btn"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          {/* LinkedIn Icon */}
          <a
            href={PORTFOLIO_DATA.hero.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="nav-icon-btn"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.59 1.59 0 1 0 0-3.18 1.59 1.59 0 0 0 0 3.18m1.4 9.74V9.93H5.06v8.57h2.8z" />
            </svg>
          </a>

          {/* Resume Button - Opens Built-in Viewer */}
          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            className="nav-link-btn cursor-pointer"
          >
            RESUME
          </button>

        </div>

        {/* Mobile Dropdown Menu (< md) */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t-2 border-[#121212] flex flex-col space-y-2 font-mono text-sm font-black animate-in fade-in duration-200">
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="uiverse-btn w-full text-center py-2"
            >
              PROJECTS
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="uiverse-btn w-full text-center py-2"
            >
              EXPERIENCE
            </a>
            <a
              href="#stack"
              onClick={() => setMobileMenuOpen(false)}
              className="uiverse-btn w-full text-center py-2"
            >
              STACK
            </a>
            <a
              href="#certificates"
              onClick={() => setMobileMenuOpen(false)}
              className="uiverse-btn w-full text-center py-2"
            >
              CERTIFICATES
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="uiverse-btn w-full text-center py-2"
            >
              CONTACT
            </a>

            <div className="flex items-center space-x-2 pt-1">
              <a
                href={PORTFOLIO_DATA.hero.github}
                target="_blank"
                rel="noreferrer"
                className="uiverse-btn flex-1 text-center py-2"
              >
                GITHUB
              </a>
              <a
                href={PORTFOLIO_DATA.hero.linkedin}
                target="_blank"
                rel="noreferrer"
                className="uiverse-btn flex-1 text-center py-2"
              >
                LINKEDIN
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsResumeOpen(true);
              }}
              className="uiverse-btn w-full text-center py-2 bg-[#FFE500]"
            >
              RESUME
            </button>
          </div>
        )}

        {/* Built-in Resume Viewer Modal */}
        <ResumeViewerModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          resumeUrl={PORTFOLIO_DATA.hero.resumeUrl}
          previewUrl={PORTFOLIO_DATA.hero.resumePreviewUrl}
        />
      </div>
    </header>
  );
};
