import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle2, Github, Layers } from 'lucide-react';
import { PROFILE } from '../data/resume';
import ProjectPreview from './ProjectPreview';
import TechBadge from './TechBadge';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d110e]/70 p-4 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] shadow-2xl dark:border-[#2a332d] dark:bg-[#19201b]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#111512]/65 text-[#f7f3ec] backdrop-blur-xs transition-colors hover:bg-[#111512]"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectPreview type={project.previewType} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#b4532a] dark:text-[#e0a672]">
                  {project.index}
                </span>
                <span className="rounded-full bg-[#e6eee9] px-2.5 py-0.5 text-xs font-semibold text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6f675e] dark:text-[#969084]">
                  <Calendar className="h-3.5 w-3.5" />
                  {project.date}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-semibold text-[#1c1917] sm:text-3xl dark:text-[#f2ece1]"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#575049] dark:text-[#b2ab9f]">
                {project.tagline}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-[#3d3732] dark:text-[#d8d1c4]">
                {project.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#6f675e] uppercase dark:text-[#969084]">
                  Key Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3d3732] dark:text-[#d8d1c4]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b4532a] dark:text-[#e0a672]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#ded6c8] pt-5 dark:border-[#2a332d]">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#6f675e] uppercase dark:text-[#969084]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Technology Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={project.repoUrl || PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1b4332] px-4 py-2 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#b4532a] dark:bg-[#74c69d] dark:text-[#111512] dark:hover:bg-[#e0a672]"
                >
                  <Github className="h-4 w-4" />
                  <span>{project.repoUrl ? 'View Source on GitHub' : 'View GitHub Profile'}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-lg border border-[#c9bfa9] px-4 py-2 text-sm font-semibold text-[#1c1917] transition-colors hover:bg-[#efe9df] dark:border-[#36413a] dark:text-[#f2ece1] dark:hover:bg-[#222b25]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
