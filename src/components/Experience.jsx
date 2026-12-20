import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Github, Layers, Server } from 'lucide-react';
import { EXPERIENCE } from '../data/resume';
import SectionHeading from './SectionHeading';
import TechBadge from './TechBadge';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-[#ded6c8] bg-[#f7f3ec] py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#111512]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Internship Experience"
          description="Hands-on engineering experience applying MERN stack technologies to ship structured web applications."
        />

        <div className="space-y-6">
          {EXPERIENCE.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] shadow-xs dark:border-[#2a332d] dark:bg-[#19201b]"
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="p-6 sm:p-8 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eee9] px-3 py-1 text-xs font-semibold text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6f675e] dark:text-[#969084]">
                      <Calendar className="h-3.5 w-3.5 text-[#b4532a] dark:text-[#e0a672]" />
                      {exp.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                        {exp.projectTitle}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#575049] dark:text-[#b2ab9f]">
                        {exp.role} · {exp.organization}
                      </p>
                    </div>

                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9bfa9] bg-[#f7f3ec] px-3 py-1.5 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#36413a] dark:bg-[#111512] dark:text-[#f2ece1] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#575049] dark:text-[#b2ab9f]">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3d3732] dark:text-[#d8d1c4]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b4532a] dark:text-[#e0a672]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <TechBadge key={tech} name={tech} />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-[#ded6c8] bg-[#efe9df]/70 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l dark:border-[#2a332d] dark:bg-[#141a15]">
                  <p className="mb-5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#6f675e] uppercase dark:text-[#969084]">
                    Skills Acquired
                  </p>

                  <div className="space-y-5">
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1b4332] dark:text-[#74c69d]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Frontend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skillsAcquired.frontend.map((skill) => (
                          <TechBadge key={skill} name={skill} />
                        ))}
                      </div>
                    </div>

                    <div className="h-px bg-[#d6cdbc] dark:bg-[#2a332d]" />

                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1b4332] dark:text-[#74c69d]">
                        <Server className="h-3.5 w-3.5" />
                        <span>Backend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skillsAcquired.backend.map((skill) => (
                          <TechBadge key={skill} name={skill} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
