import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/variants';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  index?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  index,
}: Props) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} mb-16 md:mb-24`}
    >
      <motion.div variants={fadeUp} className="flex items-center gap-3">
        {index && (
          <span className="font-mono text-sm text-primary/70">{index}</span>
        )}
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary">
          {eyebrow}
        </span>
        <span className="h-px w-12 bg-gradient-to-r from-primary/60 to-transparent" />
      </motion.div>

      <motion.h2
        variants={fadeUp}
        className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] max-w-3xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={`text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
