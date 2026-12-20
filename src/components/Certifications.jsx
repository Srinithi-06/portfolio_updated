import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/resume';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-[#ded6c8] bg-[#f7f3ec] py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#111512]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Certifications"
          description="Verified training and coursework spanning Design Thinking, Java, Python, Data Structures & Algorithms, and C/C++."
        />

        <div className="overflow-hidden rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] dark:border-[#2a332d] dark:bg-[#19201b]">
          <div className="hidden grid-cols-12 border-b border-[#ded6c8] bg-[#efe9df] px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#575049] uppercase sm:grid dark:border-[#2a332d] dark:bg-[#141a15] dark:text-[#969084]">
            <span className="col-span-7">Certification Title</span>
            <span className="col-span-3">Issuing Organization</span>
            <span className="col-span-2 text-right">Year</span>
          </div>

          <ul className="divide-y divide-[#e3dbcd] dark:divide-[#2a332d]">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.li
                key={cert.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-center gap-2 px-6 py-4 transition-colors hover:bg-[#f7f3ec]/80 sm:grid-cols-12 sm:gap-4 dark:hover:bg-[#1f2721]"
              >
                <div className="flex items-center gap-3 sm:col-span-7">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      cert.highlight
                        ? 'bg-[#e6eee9] text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]'
                        : 'bg-[#efe9df] text-[#6f675e] dark:bg-[#222a24] dark:text-[#969084]'
                    }`}
                  >
                    {cert.highlight ? (
                      <BadgeCheck className="h-4.5 w-4.5" />
                    ) : (
                      <Award className="h-4.5 w-4.5" />
                    )}
                  </span>
                  <span className="text-[14.5px] font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                    {cert.title}
                  </span>
                </div>

                <div className="pl-12 sm:col-span-3 sm:pl-0">
                  <span
                    className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                      cert.highlight
                        ? 'border border-[#b4532a]/25 bg-[#f5e6de] text-[#943f1c] dark:border-[#e0a672]/30 dark:bg-[#2e2018] dark:text-[#e0a672]'
                        : 'border border-[#ded6c8] bg-[#f7f3ec] text-[#575049] dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#b2ab9f]'
                    }`}
                  >
                    {cert.issuer}
                  </span>
                </div>

                <div className="pl-12 sm:col-span-2 sm:pl-0 sm:text-right">
                  <span className="font-mono text-sm font-medium text-[#575049] tabular-nums dark:text-[#b2ab9f]">
                    {cert.year}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
