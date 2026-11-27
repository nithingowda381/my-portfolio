import React, { useState } from 'react';
import { PORTFOLIO_DATA, Experience } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  const [selectedExpId, setSelectedExpId] = useState<string>(PORTFOLIO_DATA.experiences[0].id);

  const selectedExp = PORTFOLIO_DATA.experiences.find(e => e.id === selectedExpId) || PORTFOLIO_DATA.experiences[0];

  return (
    <section id="experience" className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise">
      {/* Header */}
      <div className="mb-12">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Work Experience
        </h2>
      </div>

      {/* Mobile Stream: As user scrolls down, each experience is revealed sequentially */}
      <div className="lg:hidden space-y-6">
        {PORTFOLIO_DATA.experiences.map((exp: Experience) => (
          <div
            key={exp.id}
            className="neo-box p-4 sm:p-6 bg-white space-y-4 scroll-rise"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#121212] font-mono text-xs font-bold">
              <span className="px-2.5 py-1 bg-[#121212] text-[#FFE500] uppercase">
                {exp.company}
              </span>
              <span className="text-[#2d8cf0]">
                {exp.period}
              </span>
            </div>

            <div>
              <h3 className="font-heading font-black text-xl text-[#121212] uppercase leading-tight">
                {exp.role}
              </h3>
              <div className="font-mono text-xs text-[#666] font-bold mt-1">
                {exp.location || 'Bengaluru, Karnataka, India'}
                {exp.employmentType && ` · ${exp.employmentType}`}
              </div>
            </div>

            <p className="font-sans text-sm text-[#333] font-medium leading-relaxed">
              {exp.description}
            </p>

            {/* Key Deliverables */}
            <div className="p-3.5 bg-[#F4F4F0] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] space-y-2">
              <div className="font-mono text-[11px] font-bold text-[#121212] uppercase tracking-wider">
                KEY DELIVERABLES:
              </div>
              {exp.achievements.map((ach, aIdx) => (
                <div key={aIdx} className="font-sans text-xs sm:text-sm text-[#222] font-medium flex items-start space-x-2">
                  <span className="text-[#2d8cf0] font-mono font-bold">&bull;</span>
                  <span className="leading-relaxed">{ach}</span>
                </div>
              ))}
            </div>

            {/* Technology Badges */}
            <div className="pt-2 border-t-2 border-[#121212] flex flex-wrap gap-1.5">
              {exp.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-[11px] font-bold px-2 py-0.5 bg-[#FFFFFF] border border-[#121212] text-[#121212] shadow-[1px_1px_0px_#121212]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop 2-Column Interactive Dossier (>= lg) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Desktop Interactive Tabs */}
        <div className="lg:col-span-5 space-y-3 font-mono">
          {PORTFOLIO_DATA.experiences.map((exp: Experience) => {
            const isSelected = exp.id === selectedExpId;
            return (
              <div
                key={exp.id}
                onMouseEnter={() => setSelectedExpId(exp.id)}
                onClick={() => setSelectedExpId(exp.id)}
                className={`p-4 border-2 border-[#121212] cursor-pointer transition-all duration-200 select-none ${
                  isSelected
                    ? 'bg-[#FFE500] shadow-[5px_5px_0px_#121212] translate-x-1.5'
                    : 'bg-white hover:bg-[#FFFDE6] hover:translate-x-1 shadow-[3px_3px_0px_#121212]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold pb-1">
                  <span className="text-[#2d8cf0]">{exp.company}</span>
                  <span className="text-[#666]">{exp.period}</span>
                </div>
                <h3 className="font-heading text-base text-[#121212] uppercase truncate">
                  {exp.role}
                </h3>
                {exp.employmentType && (
                  <div className="text-[11px] text-[#555] font-semibold mt-0.5">
                    {exp.employmentType}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Active Role Detail Pane */}
        <div className="lg:col-span-7 neo-box p-8 space-y-5 bg-white transition-all duration-200 w-full">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-[#121212] font-mono text-xs font-bold">
            <span className="px-2.5 py-1 bg-[#121212] text-[#FFE500] uppercase">
              {selectedExp.company}
            </span>
            <span className="text-[#2d8cf0]">
              {selectedExp.period}
            </span>
          </div>

          <div>
            <h3 className="font-heading text-2xl text-[#121212] uppercase leading-tight">
              {selectedExp.role}
            </h3>
            <div className="font-mono text-xs text-[#666] font-bold mt-1">
              {selectedExp.location || 'Bengaluru, Karnataka, India'}
            </div>
          </div>

          <p className="font-sans text-base text-[#333] font-medium leading-relaxed">
            {selectedExp.description}
          </p>

          {/* Key Deliverables */}
          <div className="p-4 bg-[#F4F4F0] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] space-y-2">
            <div className="font-mono text-xs font-bold text-[#121212] uppercase tracking-wider">
              KEY DELIVERABLES:
            </div>
            {selectedExp.achievements.map((ach, aIdx) => (
              <div key={aIdx} className="font-sans text-sm text-[#222] font-medium flex items-start space-x-2">
                <span className="text-[#2d8cf0] font-mono font-bold">&bull;</span>
                <span className="leading-relaxed">{ach}</span>
              </div>
            ))}
          </div>

          {/* Technology Badges */}
          <div className="pt-3 border-t-2 border-[#121212]">
            <span className="font-mono text-[11px] font-bold text-[#666] uppercase block mb-2">
              ENVIRONMENT & TOOLS:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedExp.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-xs font-bold px-2.5 py-1 bg-[#FFFFFF] border-2 border-[#121212] text-[#121212] shadow-[2px_2px_0px_#121212]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
