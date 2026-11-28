import React from 'react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#121212] flex items-center justify-center p-6">
      <div className="bg-white border-3 border-[#121212] shadow-[8px_8px_0px_#121212] rounded-[6px] max-w-lg w-full p-8 sm:p-12 text-center space-y-6">
        <div>
          <h1 className="font-heading font-black text-7xl sm:text-8xl text-[#121212] tracking-tight leading-none mb-3">
            404
          </h1>

          <h2 className="font-heading font-bold text-2xl uppercase tracking-tight text-[#121212]">
            Page Not Found
          </h2>

          <p className="font-sans text-sm text-[#555] mt-3 leading-relaxed max-w-sm mx-auto">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className="pt-2">
          <a
            href={import.meta.env.BASE_URL}
            className="uiverse-btn w-full py-3.5 text-sm font-mono font-bold bg-[#FFE500] inline-block text-center"
          >
            RETURN TO PORTFOLIO &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

