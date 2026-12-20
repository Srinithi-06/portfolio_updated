import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d110e]/75 p-4 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] shadow-2xl dark:border-[#2a332d] dark:bg-[#19201b]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ded6c8] bg-[#1b4332] px-5 py-3.5 text-[#f7f3ec] dark:border-[#2a332d] dark:bg-[#0d1410]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4.5 w-4.5 text-[#e0a672]" />
                <div>
                  <h3 id="resume-modal-title" className="font-display text-base font-semibold leading-tight">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-[#d8e6de]/80 uppercase">
                    Preview · View · Download
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resume.viewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#f7f3ec]/25 bg-[#f7f3ec]/10 px-3 py-1.5 text-xs font-semibold text-[#f7f3ec] transition-colors hover:bg-[#f7f3ec]/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open in Drive</span>
                </a>
                <a
                  href={PROFILE.resume.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#e0a672] px-3 py-1.5 text-xs font-semibold text-[#111512] transition-colors hover:bg-[#ecc096]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="ml-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#f7f3ec]/10 text-[#f7f3ec] transition-colors hover:bg-[#f7f3ec]/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#efe9df] dark:bg-[#111512]">
              <iframe
                src={PROFILE.resume.previewUrl}
                title={`${PROFILE.name} Resume Preview`}
                className="h-full w-full border-0"
                allow="autoplay"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ded6c8] bg-[#fcfaf6] px-5 py-2.5 text-xs text-[#6f675e] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#969084]">
              <span>If the preview does not load in your browser, use Open in Drive or Download above.</span>
              <a
                href={PROFILE.resume.downloadUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="font-semibold text-[#1b4332] hover:underline dark:text-[#74c69d]"
              >
                Direct Download →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
