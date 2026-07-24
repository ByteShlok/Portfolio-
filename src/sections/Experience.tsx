import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Briefcase } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experiences, type Experience } from '../data/portfolio';
import { viewportOnce } from '../animations/variants';

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.7', 'end 0.4'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-32 section-pad overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-success/8 blur-[120px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="05"
          eyebrow="Career"
          title={
            <>
              Work <span className="gradient-text">Experience</span>
            </>
          }
          description="Roles where I shipped, learned, and grew — each one a distinct chapter of building real software for real users."
        />

        <div ref={ref} className="relative mt-4">
          {/* timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="absolute inset-0 bg-white/5" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute top-0 left-0 right-0 h-full bg-gradient-to-b from-primary via-accent to-purple-accent origin-top"
            />
          </div>

          <div className="space-y-12 md:space-y-20">
            {experiences.map((exp, i) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                isLeft={i % 2 === 0}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  exp,
  isLeft,
  index,
}: {
  exp: Experience;
  isLeft: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-center gap-8 md:gap-12 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* node */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={viewportOnce}
        transition={{ delay: 0.25, type: 'spring', stiffness: 300, damping: 18 }}
        className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10"
      >
        <div className="relative grid place-items-center w-10 h-10 rounded-full glass-strong border border-white/10">
          <Briefcase size={16} className="text-accent" />
          <span className="absolute inset-0 rounded-full bg-accent/30 blur-md -z-10" />
        </div>
      </motion.div>

      {/* empty spacer for desktop alternating layout */}
      <div className="hidden md:block flex-1" />

      {/* card */}
      <div className="flex-1 ml-20 md:ml-0">
        <div className="group glass-card p-6 md:p-7 glow-border hover:bg-white/[0.05] transition-colors">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
              {exp.period}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
              <MapPin size={12} />
              {exp.location}
            </span>
            <span className="ml-auto font-mono text-xs text-text-secondary">
              0{index + 1}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-semibold">{exp.role}</h3>
          <p className="text-accent font-medium text-sm mb-3">{exp.company}</p>
          <p className="text-text-secondary text-sm leading-relaxed mb-4">
            {exp.description}
          </p>

          <ul className="space-y-1.5 mb-4">
            {exp.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-success mt-1.5 w-1 h-1 rounded-full bg-success shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
            {exp.stack.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-full text-[10px] font-mono glass text-text-secondary"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
