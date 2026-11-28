import React from 'react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#121212] flex items-center justify-center p-6">
      <div className="bg-white border-3 border-[#121212] shadow-[8px_8px_0px_#121212] rounded-[6px] max-w-lg w-full p-8 sm:p-10 text-center">
        <div className="inline-block bg-[#FFE500] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider mb-5">
          SYSTEM STATUS: 404 EXCEPTION
        </div>

        <h1 className="font-heading font-black text-6xl sm:text-7xl text-[#121212] tracking-tight mb-2">
          404
        </h1>

        <h2 className="font-heading font-bold text-xl uppercase tracking-tight mb-4">
          Page Not Found
        </h2>

        <p className="font-sans text-sm text-[#444] mb-6 leading-relaxed">
          The requested route does not exist or has been relocated within the system architecture.
        </p>

        <div className="bg-[#F4F4F0] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] p-4 font-mono text-xs text-left mb-6 space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#666]">DIAGNOSTIC:</span>
            <span className="text-[#d32f2f] font-bold">HTTP_404_NOT_FOUND</span>
          </div>
          <div className="flex justify-between truncate">
            <span className="text-[#666]">PATH:</span>
            <span className="text-[#121212] font-bold">{window.location.pathname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">ACTION:</span>
            <span className="text-[#121212] font-bold">RESTORE ROOT ROUTE</span>
          </div>
        </div>

        <a
          href={import.meta.env.BASE_URL}
          className="uiverse-btn w-full py-3.5 text-sm font-mono font-bold bg-[#FFE500] inline-block"
        >
          RETURN TO PORTFOLIO &rarr;
        </a>
      </div>
    </div>
  );
};
