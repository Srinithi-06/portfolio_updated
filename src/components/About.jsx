import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/resume';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-[#ded6c8] bg-[#efe9df]/60 py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#161b17]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="About"
              title="Engineering thoughtful full-stack systems with strong CS fundamentals"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-[15.5px] leading-relaxed text-[#575049] dark:text-[#b2ab9f]"
            >
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] p-6 shadow-xs sm:p-8 dark:border-[#2a332d] dark:bg-[#19201b]"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6eee9] text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                    Education
                  </h3>
                  <p className="text-xs text-[#6f675e] dark:text-[#969084]">
                    Academic trajectory &amp; performance
                  </p>
                </div>
              </div>

              <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-[#d6cdbc] dark:before:bg-[#2f3a33]">
                {EDUCATION.map((edu, index) => (
                  <div key={index} className="relative pl-9">
                    <span
                      className={`absolute top-1.5 left-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 bg-[#fcfaf6] dark:bg-[#19201b] ${
                        edu.current
                          ? 'border-[#1b4332] dark:border-[#74c69d]'
                          : 'border-[#c8bead] dark:border-[#404d45]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          edu.current
                            ? 'bg-[#b4532a] dark:bg-[#e0a672]'
                            : 'bg-[#c8bead] dark:bg-[#404d45]'
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                        {edu.degree}
                      </h4>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6f675e] tabular-nums dark:text-[#969084]">
                        <Calendar className="h-3 w-3" />
                        {edu.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#575049] dark:text-[#b2ab9f]">
                      {edu.institution}
                    </p>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#ded6c8] bg-[#f7f3ec] px-2.5 py-1 text-xs font-semibold text-[#1b4332] tabular-nums dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#74c69d]">
                      <Award className="h-3.5 w-3.5 text-[#b4532a] dark:text-[#e0a672]" />
                      <span>{edu.score}</span>
                      <span className="font-normal text-[#6f675e] dark:text-[#969084]">
                        · {edu.scoreNote}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
