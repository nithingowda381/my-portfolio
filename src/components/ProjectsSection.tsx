import React, { useRef, useEffect } from 'react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';

export const ProjectsSection: React.FC = () => {
  const ropeContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ropeContainerRef.current;
    if (!el) return;

    // Mouse wheel listener for PC desktop (translates vertical wheel to horizontal rope glide)
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const canScrollLeft = el.scrollLeft > 2;
        const canScrollRight = el.scrollLeft < (el.scrollWidth - el.clientWidth - 5);

        if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
          e.preventDefault();
          el.scrollBy({ left: e.deltaY * 1.5, behavior: 'auto' });
        }
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <section
      id="projects"
      className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise"
    >
      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Projects
        </h2>
      </div>

      {/* 1. MOBILE VIEW: Natural Vertical Scroll-Reveal Stream (just like Experience section) (< md) */}
      <div className="md:hidden space-y-6">
        {PORTFOLIO_DATA.projects.map((proj: Project) => (
          <div
            key={proj.id}
            className="neo-box p-5 bg-white space-y-3.5 scroll-rise"
          >
            <div>
              <h3 className="font-heading font-black text-2xl text-[#121212] uppercase leading-tight tracking-tight">
                {proj.name}
              </h3>
              <p className="font-mono text-xs font-bold text-[#2d8cf0] mt-1">
                {proj.headline}
              </p>
            </div>

            <p className="font-sans text-sm text-[#333] font-medium leading-relaxed">
              {proj.description}
            </p>

            {/* Specifications Box */}
            <div className="p-3 bg-[#F4F4F0] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] space-y-1.5 font-mono text-xs">
              {proj.specs.map((spec, sIdx) => (
                <div key={sIdx} className="flex items-baseline justify-between">
                  <span className="text-[#666] font-bold text-[11px] uppercase">{spec.label}:</span>
                  <span className="text-[#121212] font-bold truncate max-w-[200px]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Link */}
            <div className="pt-2 border-t-2 border-[#121212] flex items-center justify-end">
              {proj.repoUrl && (
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="uiverse-btn py-1.5 px-4 text-xs font-mono font-bold"
                >
                  GITHUB REPO &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 2. PC DESKTOP VIEW: Hanging Clothesline Rope with Horizontal Wheel Scroll (>= md) */}
      <div className="hidden md:block relative pt-4 pb-2">
        
        {/* Horizontal Suspension Rope */}
        <div className="w-full h-3 bg-[#4A3728] border-2 border-[#121212] shadow-[0_4px_0_#121212] mb-[-12px] relative z-10" />

        {/* Scrollable Container with Hanging Projects */}
        <div
          ref={ropeContainerRef}
          className="flex items-start space-x-8 overflow-x-auto pb-4 pt-4 px-2 no-scrollbar"
        >
          {PORTFOLIO_DATA.projects.map((proj: Project) => (
            <div
              key={proj.id}
              className="w-[440px] shrink-0 hanging-card relative pt-6"
            >
              {/* Peg Clip */}
              <div className="rope-peg" />

              {/* Suspension Wire */}
              <div className="w-[2px] h-6 bg-[#121212] mx-auto mb-[-2px]" />

              {/* Project Card */}
              <div className="neo-box p-6 bg-white space-y-4">
                
                {/* Title & Tagline */}
                <div>
                  <h3 className="font-heading font-black text-2xl text-[#121212] uppercase leading-tight tracking-tight">
                    {proj.name}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#2d8cf0] mt-1">
                    {proj.headline}
                  </p>
                </div>

                <p className="font-sans text-sm text-[#333] font-medium leading-relaxed">
                  {proj.description}
                </p>

                {/* Specifications Box */}
                <div className="p-3.5 bg-[#F4F4F0] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] space-y-1.5 font-mono text-xs">
                  {proj.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-baseline justify-between">
                      <span className="text-[#666] font-bold text-[11px] uppercase">{spec.label}:</span>
                      <span className="text-[#121212] font-bold truncate max-w-[220px]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Link */}
                <div className="pt-3 border-t-2 border-[#121212] flex items-center justify-end">
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="uiverse-btn py-1.5 px-4 text-xs font-mono font-bold"
                    >
                      GITHUB REPO &rarr;
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
