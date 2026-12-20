import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/resume';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#ded6c8] bg-[#f7f3ec] pt-14 pb-18 sm:pt-20 sm:pb-24 dark:border-[#2a332d] dark:bg-[#111512]"
    >
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#1b4332]/8 blur-3xl dark:bg-[#74c69d]/8" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={item} className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6cdbc] bg-[#fcfaf6] px-3.5 py-1.5 text-xs font-medium text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#74c69d]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b4532a] opacity-65 dark:bg-[#e0a672]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b4532a] dark:bg-[#e0a672]" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="font-mono text-xs text-[#6f675e] dark:text-[#969084]">
            B.E. 2024–2028 · Sri Eshwar College
          </span>
        </motion.div>

        <motion.div variants={item} className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[#1c1917] sm:text-7xl lg:text-[5.25rem] lg:leading-[1.02] dark:text-[#f2ece1]">
            {PROFILE.name}
            <span className="text-[#b4532a] dark:text-[#e0a672]">.</span>
          </h1>

          <p className="mt-4 flex items-center gap-3 text-xl font-semibold text-[#1b4332] sm:text-2xl dark:text-[#74c69d]">
            <span className="h-[2px] w-8 bg-[#b4532a] dark:bg-[#e0a672]" />
            <span>{PROFILE.title}</span>
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#575049] sm:text-lg dark:text-[#b2ab9f]">
            Building scalable web applications and multi-agent AI platforms with React, Node.js, and FastAPI.
          </p>
        </motion.div>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1b4332] px-5 py-2.5 text-sm font-semibold text-[#f7f3ec] shadow-sm transition-colors hover:bg-[#143326] dark:bg-[#74c69d] dark:text-[#111512] dark:hover:bg-[#95d5b2]"
          >
            <span>Explore Projects</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#c9bfa9] bg-[#fcfaf6] px-5 py-2.5 text-sm font-semibold text-[#1c1917] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#36413a] dark:bg-[#19201b] dark:text-[#f2ece1] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
          >
            <FileText className="h-4 w-4 text-[#b4532a] dark:text-[#e0a672]" />
            <span>View Resume</span>
          </button>

          <a
            href={PROFILE.resume.downloadUrl}
            target="_blank"
            rel="noreferrer"
            download
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[#1b4332] transition-colors hover:bg-[#e6eee9] dark:text-[#74c69d] dark:hover:bg-[#1e3328]"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </a>
        </motion.div>

        {/* Clean Metrics Strip */}
        <motion.div
          variants={item}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-[#ded6c8] pt-8 sm:grid-cols-4 dark:border-[#2a332d]"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-3xl font-bold tracking-tight text-[#1b4332] tabular-nums sm:text-4xl dark:text-[#74c69d]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-[#1c1917] uppercase dark:text-[#f2ece1]">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Minimal Contact Bar */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e3dbcd] pt-6 text-sm text-[#575049] dark:border-[#2a332d] dark:text-[#b2ab9f]"
        >
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1b4332] dark:hover:text-[#74c69d]"
            >
              <Mail className="h-4 w-4 text-[#b4532a] dark:text-[#e0a672]" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#1b4332] dark:hover:text-[#74c69d]"
            >
              <Phone className="h-4 w-4 text-[#b4532a] dark:text-[#e0a672]" />
              <span>+91 {PROFILE.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#ded6c8] bg-[#fcfaf6] text-[#575049] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#b2ab9f] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#ded6c8] bg-[#fcfaf6] text-[#575049] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#b2ab9f] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
