import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/resume';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#ded6c8] bg-[#f7f3ec] dark:border-[#2a332d] dark:bg-[#111512]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5 text-sm text-[#575049] dark:text-[#b2ab9f]">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1b4332] font-display text-[10px] font-bold text-[#f7f3ec] dark:bg-[#74c69d] dark:text-[#111512]">
            {PROFILE.initials}
          </span>
          <span>
            © {year}{' '}
            <strong className="font-semibold text-[#1c1917] dark:text-[#f2ece1]">
              {PROFILE.name}
            </strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="no-print inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d6cdbc] bg-[#fcfaf6] px-3 py-1.5 text-xs font-semibold text-[#575049] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#b2ab9f] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
