import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/nithingowda381@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _captcha: 'false',
          _template: 'table'
        })
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok || result.success === 'true' || result.success === true) {
        setStatus('success');
        try {
          confetti({
            particleCount: 75,
            spread: 65,
            origin: { y: 0.65 },
            colors: ['#FFE500', '#121212', '#2d8cf0', '#ffffff']
          });
        } catch {
          // Graceful fallback if canvas is restricted
        }
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Transmission failed. Please retry or contact via direct email.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network connection error. Please verify connection and retry.');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section id="contact" className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise">
      {/* Header */}
      <div className="mb-12">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Get In Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Form Column (7 cols) */}
        <div className="lg:col-span-7">
          {status === 'success' ? (
            /* Animated Neo-Brutalist Confirmation Card */
            <div className="p-6 sm:p-8 bg-[#FFFFFF] border-2 border-[#121212] shadow-[6px_6px_0px_#121212] rounded-[5px] space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="inline-block bg-[#FFE500] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                  DISPATCH CONFIRMED // 200 OK
                </div>
                <span className="font-mono text-xs font-bold text-[#2d8cf0]">
                  TRANSMITTED
                </span>
              </div>

              <div>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#121212] uppercase tracking-tight">
                  Message Dispatched
                </h3>
                <p className="font-sans text-sm text-[#444] mt-2 leading-relaxed">
                  Thank you for reaching out, <span className="font-bold text-[#121212]">{formData.name}</span>. Your message has been routed directly to Nithin Gowda's inbox.
                </p>
              </div>

              {/* Telemetry Receipt Box */}
              <div className="bg-[#F4F4F0] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] p-4 font-mono text-xs space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-[#666] font-bold text-[11px] uppercase">RECIPIENT:</span>
                  <span className="text-[#121212] font-bold">nithingowda381@gmail.com</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[#666] font-bold text-[11px] uppercase">SENDER:</span>
                  <span className="text-[#121212] font-bold truncate max-w-[240px]">{formData.email}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[#666] font-bold text-[11px] uppercase">STATUS:</span>
                  <span className="text-[#10b981] font-bold">DELIVERED TO INBOX QUEUE</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="uiverse-btn w-full py-3 text-sm font-mono font-bold bg-[#FFE500]"
              >
                SEND ANOTHER MESSAGE &rarr;
              </button>
            </div>
          ) : (
            /* Active Contact Form */
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-8 bg-[#FFFFFF] border-2 border-[#121212] shadow-[4px_4px_0px_#121212] sm:shadow-[6px_6px_0px_#121212] rounded-[5px] flex flex-col gap-4 sm:gap-5"
            >
              {status === 'error' && (
                <div className="p-3 bg-[#ffebee] border-2 border-[#d32f2f] shadow-[2px_2px_0px_#d32f2f] font-mono text-xs font-bold text-[#d32f2f]">
                  ERROR: {errorMessage}
                </div>
              )}

              <div className="space-y-1.5 w-full">
                <label className="font-mono text-xs font-bold text-[#121212] uppercase">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                  placeholder="Enter your name"
                  className="neo-input"
                />
              </div>

              <div className="space-y-1.5 w-full">
                <label className="font-mono text-xs font-bold text-[#121212] uppercase">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                  placeholder="Enter your email"
                  className="neo-input"
                />
              </div>

              <div className="space-y-1.5 w-full">
                <label className="font-mono text-xs font-bold text-[#121212] uppercase">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  disabled={status === 'submitting'}
                  placeholder="Detail your engineering project or inquiry..."
                  className="w-full rounded-[5px] border-2 border-[#121212] bg-[#FFFFFF] shadow-[4px_4px_0px_#121212] font-mono text-sm font-semibold text-[#121212] p-3 outline-none focus:border-[#2d8cf0] focus:shadow-[4px_4px_0px_#2d8cf0] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="uiverse-btn w-full py-3 text-sm bg-[#FFE500] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#121212] animate-ping" />
                    TRANSMITTING MESSAGE...
                  </>
                ) : (
                  <>SEND MESSAGE &rarr;</>
                )}
              </button>
            </form>
          )}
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
