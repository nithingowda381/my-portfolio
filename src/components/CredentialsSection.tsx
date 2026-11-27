import React, { useRef, useEffect } from 'react';
import { PORTFOLIO_DATA, Education, Certification } from '../data/portfolio';

export const CredentialsSection: React.FC = () => {
  const ropeScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ropeScrollRef.current;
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
    <section id="certificates" className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise">
      
      {/* Header */}
      <div className="mb-10 sm:mb-12">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Education & Certifications
        </h2>
      </div>

      {/* Clean Formal Education Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
        {PORTFOLIO_DATA.education.map((edu: Education, idx: number) => (
          <div key={idx} className="neo-box p-4 sm:p-6 space-y-2.5 sm:space-y-3 font-mono bg-white">
            <div className="flex items-center justify-between text-xs border-b-2 border-[#121212] pb-2 font-bold">
              <span className="text-[#2d8cf0]">{edu.score}</span>
              <span className="text-[#666]">{edu.period}</span>
            </div>

            <div>
              <h3 className="font-heading text-base sm:text-lg text-[#121212] uppercase">
                {edu.degree}
              </h3>
              <div className="text-xs text-[#444] font-bold mt-1">
                {edu.institution}
              </div>
              <div className="text-[11px] text-[#666] mt-0.5">
                {edu.location}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 1. MOBILE VIEW: Natural Vertical Scroll-Reveal Stream (< md) */}
      <div className="md:hidden space-y-5">
        {PORTFOLIO_DATA.certifications.map((cert: Certification) => (
          <div
            key={cert.id}
            className="neo-box p-4 bg-white space-y-3"
          >
            {/* Image Frame */}
            <div className="relative aspect-[4/3] w-full bg-[#F4F4F0] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] overflow-hidden flex items-center justify-center">
              {cert.image ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-4 text-center font-mono text-xs text-[#888] font-bold">
                  DOCUMENT PREVIEW
                </div>
              )}
            </div>

            {/* Cert Info */}
            <div className="space-y-1">
              <h3 className="font-heading font-black text-sm text-[#121212] uppercase leading-tight">
                {cert.title}
              </h3>
              <div className="font-mono text-xs text-[#2d8cf0] font-bold">
                {cert.issuer}
              </div>
            </div>

            <p className="font-sans text-xs text-[#555] font-medium leading-relaxed">
              {cert.description}
            </p>
          </div>
        ))}
      </div>

      {/* 2. PC DESKTOP VIEW: Hanging Clothesline Rope with Horizontal Wheel Scroll (>= md) */}
      <div className="hidden md:block relative pt-4 pb-2">
        
        {/* Horizontal Suspension Rope */}
        <div className="w-full h-3 bg-[#4A3728] border-2 border-[#121212] shadow-[0_4px_0_#121212] mb-[-12px] relative z-10" />

        {/* Scrollable Container with Hanging Certificates */}
        <div
          ref={ropeScrollRef}
          className="flex items-start space-x-8 overflow-x-auto pb-4 pt-4 px-2 no-scrollbar"
        >
          {PORTFOLIO_DATA.certifications.map((cert: Certification) => (
            <div
              key={cert.id}
              className="w-[320px] shrink-0 hanging-card relative pt-6"
            >
              {/* Peg Clip */}
              <div className="rope-peg" />

              {/* Suspension Wire */}
              <div className="w-[2px] h-6 bg-[#121212] mx-auto mb-[-2px]" />

              {/* Certificate Polaroid Box */}
              <div className="neo-box p-4 bg-white space-y-3">
                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full bg-[#F4F4F0] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] overflow-hidden flex items-center justify-center">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-4 text-center font-mono text-xs text-[#888] font-bold">
                      DOCUMENT PREVIEW
                    </div>
                  )}
                </div>

                {/* Cert Info */}
                <div className="space-y-1">
                  <h3 className="font-heading text-sm text-[#121212] uppercase leading-tight line-clamp-2">
                    {cert.title}
                  </h3>
                  <div className="font-mono text-xs text-[#2d8cf0] font-bold">
                    {cert.issuer}
                  </div>
                </div>

                <p className="font-sans text-xs text-[#555] font-medium leading-relaxed line-clamp-3">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
