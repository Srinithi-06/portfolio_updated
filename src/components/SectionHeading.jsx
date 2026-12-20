import { motion } from 'framer-motion';

export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[#1b4332] uppercase dark:text-[#74c69d] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-[#b4532a] dark:text-[#e0a672]">{index}</span>}
        {index && <span className="h-px w-7 bg-[#b4532a]/50 dark:bg-[#e0a672]/50" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1c1917] sm:text-4xl dark:text-[#f2ece1]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#575049] dark:text-[#b2ab9f]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
