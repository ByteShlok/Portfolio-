import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { journey } from '../data/portfolio';
import { fadeUp, viewportOnce } from '../animations/variants';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.4'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" className="relative py-32 section-pad overflow-hidden">
      <div className="container-max">
        <SectionHeading
          index="01"
          eyebrow="The Story"
          title={
            <>
              My <span className="gradient-text">Journey</span>
            </>
          }
          description="Every line of code written has been a step. This is the path from curious student to engineer who ships products used by hundreds of teams."
        />

        <div ref={containerRef} className="relative mt-8">
          {/* center line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="absolute inset-0 bg-white/5" />
            <motion.div
              style={{ height: lineHeight }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-accent to-purple-accent origin-top"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {journey.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <TimelineNode key={step.id} step={step} isLeft={isLeft} index={i} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineNode({
  step,
  isLeft,
  index,
}: {
  step: (typeof journey)[number];
  isLeft: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`relative flex items-center gap-8 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* node dot */}
      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 18 }}
          className="relative grid place-items-center w-12 h-12 rounded-2xl glass-strong border border-white/10"
        >
          <step.icon className="text-primary" size={20} />
          <span className="absolute inset-0 rounded-2xl bg-primary/20 blur-md -z-10" />
        </motion.div>
      </div>

      {/* spacer for opposite side on desktop */}
      <div className="hidden md:block flex-1" />

      {/* card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50, rotateY: isLeft ? -8 : 8 }}
        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 ml-20 md:ml-0 group"
        style={{ transformPerspective: 800 }}
      >
        <div className="glass-card p-6 md:p-7 glow-border hover:bg-white/[0.05] transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary/80">
              {step.year}
            </span>
            <span className="font-mono text-xs text-text-secondary">
              0{index + 1}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-semibold mb-2 group-hover:text-white transition-colors">
            {step.title}
          </h3>
          <p className="text-text-secondary leading-relaxed text-sm md:text-base">
            {step.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
