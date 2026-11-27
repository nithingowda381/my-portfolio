import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise">
      {/* Header */}
      <div className="mb-12">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Get In Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Clean Uiverse Form without verbose dispatch headings (7 cols) */}
        <div className="lg:col-span-7">
          <form
            action="https://formsubmit.co/nithingowda381@gmail.com"
            method="POST"
            onSubmit={() => setSubmitted(true)}
            className="p-4 sm:p-8 bg-[#FFFFFF] border-2 border-[#121212] shadow-[4px_4px_0px_#121212] sm:shadow-[6px_6px_0px_#121212] rounded-[5px] flex flex-col gap-4 sm:gap-5"
          >
            <input type="text" name="_honey" style={{ display: 'none' }} />
            <input type="hidden" name="_subject" value="New Portfolio Contact Form Submission" />
            <input type="hidden" name="_next" value="https://nithingowda-portfolio.vercel.app/" />

            <div className="space-y-1.5 w-full">
              <label className="font-mono text-xs font-bold text-[#121212] uppercase">Your Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="neo-input"
              />
            </div>

            <div className="space-y-1.5 w-full">
              <label className="font-mono text-xs font-bold text-[#121212] uppercase">Email Address</label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="neo-input"
              />
            </div>

            <div className="space-y-1.5 w-full">
              <label className="font-mono text-xs font-bold text-[#121212] uppercase">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Detail your engineering project or inquiry..."
                className="w-full rounded-[5px] border-2 border-[#121212] bg-[#FFFFFF] shadow-[4px_4px_0px_#121212] font-mono text-sm font-semibold text-[#121212] p-3 outline-none focus:border-[#2d8cf0] focus:shadow-[4px_4px_0px_#2d8cf0] transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="uiverse-btn w-full py-3 text-sm bg-[#FFE500]"
            >
              SEND MESSAGE &rarr;
            </button>
          </form>
        </div>

        {/* Right Info Box & Resume without clutter (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="neo-box p-6 space-y-4 bg-white">
            <h3 className="font-heading text-lg text-[#121212] uppercase">
              Resume
            </h3>

            <a
              href={PORTFOLIO_DATA.hero.resumeUrl}
              download="Nithin_Gowda_MS_Resume.pdf"
              className="uiverse-btn w-full text-center block text-xs py-3"
            >
              DOWNLOAD PDF RESUME
            </a>
          </div>

          <div className="neo-box p-6 space-y-3 font-mono text-xs font-bold bg-white">
            <div className="flex justify-between py-1 text-[#121212]">
              <span className="text-[#666]">EMAIL:</span>
              <a href={`mailto:${PORTFOLIO_DATA.hero.email}`} className="text-[#2d8cf0] hover:underline">
                {PORTFOLIO_DATA.hero.email}
              </a>
            </div>

            <div className="flex justify-between py-1 text-[#121212]">
              <span className="text-[#666]">PHONE:</span>
              <a href={`tel:${PORTFOLIO_DATA.hero.phone}`} className="text-[#121212] hover:underline">
                {PORTFOLIO_DATA.hero.phone}
              </a>
            </div>

            <div className="flex justify-between py-1 text-[#121212]">
              <span className="text-[#666]">LOCATION:</span>
              <span>{PORTFOLIO_DATA.hero.location}</span>
            </div>

            <div className="flex justify-between py-1 pt-3 border-t-2 border-[#121212] text-[#121212]">
              <span className="text-[#666]">LINKS:</span>
              <div className="space-x-3">
                <a href={PORTFOLIO_DATA.hero.linkedin} target="_blank" rel="noreferrer" className="text-[#2d8cf0] hover:underline">
                  [LINKEDIN]
                </a>
                <a href={PORTFOLIO_DATA.hero.github} target="_blank" rel="noreferrer" className="text-[#2d8cf0] hover:underline">
                  [GITHUB]
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t-2 border-[#121212] flex flex-col sm:flex-row items-center justify-between font-mono text-xs font-bold text-[#555] gap-4">
        <div>
          &copy; {new Date().getFullYear()} NITHIN GOWDA M S
        </div>
        <div className="font-mono text-xs text-[#121212] font-bold">
          BENGALURU, INDIA
        </div>
      </footer>
    </section>
  );
};
