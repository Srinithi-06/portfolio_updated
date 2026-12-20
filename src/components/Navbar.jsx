import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/resume';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, onToggleTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#ded6c8]/90 bg-[#f7f3ec]/90 backdrop-blur-md dark:border-[#2a332d]/90 dark:bg-[#111512]/90'
          : 'border-b border-transparent bg-[#f7f3ec]/75 backdrop-blur-sm dark:bg-[#111512]/75'
      }`}
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#b4532a] dark:from-[#74c69d] dark:via-[#52b788] dark:to-[#e0a672]"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Srinithi S — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1b4332] font-display text-xs font-bold tracking-tight text-[#f7f3ec] transition-colors group-hover:bg-[#b4532a] dark:bg-[#74c69d] dark:text-[#111512] dark:group-hover:bg-[#e0a672]">
            {PROFILE.initials}
          </span>
          <span className="font-display text-[17px] font-semibold tracking-tight text-[#1c1917] dark:text-[#f2ece1]">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.slice(0, 6).map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#1b4332] dark:text-[#74c69d]'
                    : 'text-[#575049] hover:text-[#1c1917] dark:text-[#b2ab9f] dark:hover:text-[#f2ece1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#b4532a] dark:bg-[#e0a672]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#ded6c8] bg-[#fcfaf6] text-[#575049] transition-colors hover:border-[#1b4332]/40 hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#b2ab9f] dark:hover:border-[#74c69d]/50 dark:hover:text-[#74c69d]"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg bg-[#1b4332] px-3.5 py-2 text-sm font-medium text-[#f7f3ec] transition-colors hover:bg-[#b4532a] sm:inline-flex dark:bg-[#74c69d] dark:text-[#111512] dark:hover:bg-[#e0a672]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#ded6c8] bg-[#fcfaf6] text-[#1c1917] lg:hidden dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#f2ece1]"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#ded6c8] bg-[#fcfaf6] lg:hidden dark:border-[#2a332d] dark:bg-[#161b17]"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#e6eee9] text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]'
                        : 'text-[#575049] hover:bg-[#efe9df] dark:text-[#b2ab9f] dark:hover:bg-[#19201b]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1b4332] px-3 py-2.5 text-sm font-semibold text-[#f7f3ec] dark:bg-[#74c69d] dark:text-[#111512]"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
