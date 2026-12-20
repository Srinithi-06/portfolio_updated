import { motion } from 'framer-motion';
import { ArrowUpRight, Star, Terminal, Trophy } from 'lucide-react';
import { CODING_PROFILES } from '../data/resume';
import SectionHeading from './SectionHeading';

const ACCENT_STYLES = {
  amber: {
    bar: 'bg-[#b4741f] dark:bg-[#e5b567]',
    badge: 'bg-[#f6ecd9] text-[#8c5712] dark:bg-[#2d2415] dark:text-[#e5b567]',
    icon: Terminal,
  },
  blue: {
    bar: 'bg-[#1b4332] dark:bg-[#74c69d]',
    badge: 'bg-[#e6eee9] text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]',
    icon: Trophy,
  },
  emerald: {
    bar: 'bg-[#b4532a] dark:bg-[#e0a672]',
    badge: 'bg-[#f5e6de] text-[#943f1c] dark:bg-[#312018] dark:text-[#e0a672]',
    icon: Star,
  },
};

export default function CodingProfiles() {
  return (
    <section
      id="profiles"
      className="border-b border-[#ded6c8] bg-[#efe9df]/60 py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#161b17]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrow="Problem Solving"
          title="Coding Profiles"
          description="Consistent algorithmic and SQL practice demonstrated across competitive programming platforms."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CODING_PROFILES.map((profile, idx) => {
            const style = ACCENT_STYLES[profile.accent] || ACCENT_STYLES.blue;
            const Icon = style.icon;

            return (
              <motion.article
                key={profile.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] p-6 shadow-xs transition-all hover:border-[#1b4332]/40 hover:shadow-[0_14px_34px_-20px_rgba(27,67,50,0.22)] dark:border-[#2a332d] dark:bg-[#19201b] dark:hover:border-[#74c69d]/40"
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.badge}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  {profile.url ? (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#ded6c8] bg-[#f7f3ec] px-2.5 py-1 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#d8d1c4] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
                    >
                      <span>Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] font-medium text-[#6f675e] dark:text-[#969084]">
                      Verified Stats
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                  {profile.platform}
                </h3>

                <div className="mt-4">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-[#6f675e] uppercase dark:text-[#969084]">
                    {profile.primaryLabel}
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold tracking-tight text-[#1c1917] tabular-nums dark:text-[#f2ece1]">
                    {profile.primaryValue}
                  </p>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e6dfd2] dark:bg-[#242d27]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${profile.barPercent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${style.bar}`}
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#e3dbcd] pt-4 dark:border-[#2a332d]">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-[11px] text-[#6f675e] dark:text-[#969084]">{stat.label}</p>
                      <p className="mt-0.5 text-sm font-bold text-[#1c1917] tabular-nums dark:text-[#f2ece1]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#6f675e] dark:text-[#969084]">
                  {profile.note}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
