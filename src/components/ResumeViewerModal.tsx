import React, { useEffect } from 'react';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl: string;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({
  isOpen,
  onClose,
  resumeUrl
}) => {
  // Close on Escape key press
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[90vh] bg-[#FFFFFF] border-3 border-[#121212] shadow-[8px_8px_0px_#121212] rounded-[6px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar matching Neo-Brutalist design */}
        <div className="bg-[#F4F4F0] border-b-2 border-[#121212] px-4 sm:px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <span className="w-3.5 h-3.5 rounded-full bg-[#FFE500] border-2 border-[#121212]" />
            <h3 className="font-heading font-black text-sm sm:text-base text-[#121212] tracking-tight uppercase">
              Resume — Nithin Gowda M S
            </h3>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <a
              href={resumeUrl}
              download="Nithin_Gowda_MS_Resume.pdf"
              className="uiverse-btn py-1.5 px-3 sm:px-4 text-xs font-mono font-bold bg-[#FFE500]"
            >
              DOWNLOAD RESUME &darr;
            </a>

            <button
              type="button"
              onClick={onClose}
              className="uiverse-btn py-1.5 px-3 text-xs font-mono font-bold bg-white hover:bg-[#121212] hover:text-white transition-colors"
              aria-label="Close Viewer"
            >
              CLOSE &times;
            </button>
          </div>
        </div>

        {/* Modal Viewer Body */}
        <div className="flex-1 w-full bg-[#E5E5E0] relative flex flex-col">
          <iframe
            src={`${resumeUrl}#toolbar=1&navpanes=0`}
            title="Resume Preview"
            className="w-full h-full flex-1 border-0"
          />

          {/* Mobile Fallback Strip */}
          <div className="sm:hidden bg-[#FFFFFF] border-t-2 border-[#121212] p-2 text-center font-mono text-[11px] text-[#555]">
            PDF preview not loading?{' '}
            <a
              href={resumeUrl}
              download="Nithin_Gowda_MS_Resume.pdf"
              className="text-[#2d8cf0] font-bold underline"
            >
              Download direct PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
