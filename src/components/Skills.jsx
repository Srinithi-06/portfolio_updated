import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resume';
import SectionHeading from './SectionHeading';
import TechBadge from './TechBadge';

const ICON_MAP = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  tools: Wrench,
  concepts: Cpu,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[#ded6c8] bg-[#f7f3ec] py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#111512]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Capabilities"
          title="Technical Skills"
          description="Languages, frameworks, databases, developer tooling, and foundational computer science concepts."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Code2;
            const isWide = group.id === 'concepts';

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1b4332]/40 hover:bg-gradient-to-br hover:from-[#fcfaf6] hover:to-[#e6eee9]/45 hover:shadow-[0_14px_34px_-22px_rgba(27,67,50,0.28)] dark:border-[#2a332d] dark:bg-[#19201b] dark:hover:border-[#74c69d]/40 dark:hover:from-[#19201b] dark:hover:to-[#1e3328]/50 ${
                  isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ded6c8] bg-[#e6eee9] text-[#1b4332] dark:border-[#2a332d] dark:bg-[#1e3328] dark:text-[#74c69d]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#6f675e] dark:text-[#969084]">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <TechBadge key={skill} name={skill} variant="tile" />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
