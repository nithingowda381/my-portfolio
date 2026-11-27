import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { PhysicsIdCard } from './PhysicsIdCard';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="pt-24 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 max-w-6xl mx-auto scroll-rise">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Information Pane (7 cols) */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          
          <div>
            <h1 className="font-mono text-3xl sm:text-5xl lg:text-6xl font-black text-[#121212] tracking-tight leading-[1.1] uppercase">
              NITHIN GOWDA M S
            </h1>
            <div className="font-mono text-sm sm:text-lg font-bold text-[#2d8cf0] uppercase tracking-wide mt-2">
              AI & MACHINE LEARNING ENGINEER
            </div>
          </div>

          <p className="font-sans text-sm sm:text-base text-[#333333] leading-relaxed font-medium max-w-xl">
            {PORTFOLIO_DATA.hero.summary}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <a href="#projects" className="uiverse-btn text-xs sm:text-sm py-2 px-4">
              VIEW PROJECTS &rarr;
            </a>
            <a
              href="#contact"
              className="uiverse-btn text-xs sm:text-sm py-2 px-4 bg-[#FFE500]"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        {/* Right Interactive Physics ID Card Badge (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <PhysicsIdCard />
        </div>

      </div>
    </section>
  );
};
