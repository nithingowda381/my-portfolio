import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl: string;
  previewUrl?: string;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({
  isOpen,
  onClose,
  resumeUrl,
  previewUrl
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background body scroll and listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[92vh] sm:h-[90vh] bg-[#FFFFFF] border-3 border-[#121212] shadow-[8px_8px_0px_#121212] rounded-[6px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar matching Neo-Brutalist design */}
        <div className="bg-[#F4F4F0] border-b-2 border-[#121212] px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between shrink-0 gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#FFE500] border-2 border-[#121212] shrink-0" />
            <h3 className="font-heading font-black text-xs sm:text-base text-[#121212] tracking-tight uppercase truncate">
              Resume — Nithin Gowda M S
            </h3>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href={resumeUrl}
              download="Nithin_Gowda_MS_Resume.pdf"
              className="uiverse-btn py-1.5 px-2.5 sm:px-4 text-[11px] sm:text-xs font-mono font-bold bg-[#FFE500]"
            >
              DOWNLOAD RESUME &darr;
            </a>

            <button
              type="button"
              onClick={onClose}
              className="uiverse-btn py-1.5 px-2.5 sm:px-3 text-[11px] sm:text-xs font-mono font-bold bg-white hover:bg-[#121212] hover:text-white transition-colors"
              aria-label="Close Viewer"
            >
              CLOSE &times;
            </button>
          </div>
        </div>

        {/* Modal Viewer Body - Clean document rendering without browser toolbars */}
        <div className="flex-1 w-full bg-[#E5E5E0] relative overflow-y-auto p-3 sm:p-6 flex justify-center">
          <div className="bg-white border-2 border-[#121212] shadow-[4px_4px_0px_#121212] sm:shadow-[6px_6px_0px_#121212] w-full max-w-2xl h-fit">
            <img
              src={previewUrl || resumeUrl}
              alt="Nithin Gowda M S - Resume"
              className="w-full h-auto block select-none"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
