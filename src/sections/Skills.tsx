import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { skillCategories, type SkillCategory } from '../data/portfolio';
import { staggerContainer, viewportOnce } from '../animations/variants';

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 section-pad overflow-hidden">
      {/* glow accents */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-purple-accent/10 blur-[120px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title={
            <>
              Skills & <span className="gradient-text">Arsenal</span>
            </>
          }
          description="A T-shaped skill set spanning the full stack — from pixel-perfect interfaces to distributed backends and AI-powered features."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((cat) => (
            <SkillCard key={cat.id} cat={cat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillCard({ cat }: { cat: SkillCategory }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sRy = useSpring(ry, { stiffness: 200, damping: 20 });
  const glowX = useTransform(sRx, [-10, 10], ['0%', '100%']);
  const glowY = useTransform(sRy, [-10, 10], ['0%', '100%']);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 14);
    rx.set(-py * 14);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="perspective-1000"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX: sRx, rotateY: sRy, transformStyle: 'preserve-3d' }}
        className="group relative glass-card p-6 h-full overflow-hidden hover:border-white/20 transition-colors"
        data-cursor={cat.title}
      >
        {/* hover glow that follows pointer */}
        <motion.div
          style={{ left: glowX, top: glowY }}
          className="absolute w-40 h-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />

        <div style={{ transform: 'translateZ(40px)' }} className="relative">
          <div className="flex items-start justify-between mb-5">
            <div className={`grid place-items-center w-14 h-14 rounded-2xl glass ${cat.color} group-hover:scale-110 transition-transform`}>
              <cat.icon size={26} />
            </div>
            <span className="font-mono text-xs text-text-secondary">{cat.level}%</span>
          </div>

          <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-5">{cat.description}</p>

          {/* progress bar */}
          <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-6">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${cat.level}%` }}
              viewport={viewportOnce}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className={`absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent rounded-full`}
            />
          </div>

          {/* tech icons */}
          <div className="flex flex-wrap gap-2">
            {cat.technologies.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 text-xs text-text-secondary glass rounded-lg px-2.5 py-1.5 group-hover:text-white transition-colors"
              >
                <tech.icon className="text-primary/70" size={13} />
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
