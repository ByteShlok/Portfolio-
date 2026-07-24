import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Check, TrendingUp, Layers, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projects, type Project } from '../data/portfolio';
import { viewportOnce } from '../animations/variants';

const variantStyles = [
  { initial: { opacity: 0, y: 80 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, x: -80 }, animate: { opacity: 1, x: 0 } },
  { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } },
  { initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, animate: { opacity: 1, clipPath: 'inset(0 0% 0 0)' } },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 section-pad overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[140px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title={
            <>
              Featured <span className="gradient-text">Projects</span>
            </>
          }
          description="Each project is a case study — a real problem, a deliberate solution, and measurable results. Hover to explore."
        />

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              flipped={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  flipped,
}: {
  project: Project;
  index: number;
  flipped: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sRy = useSpring(ry, { stiffness: 150, damping: 18 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
  };

  const variant = variantStyles[index % variantStyles.length];

  return (
    <motion.div
      ref={ref}
      initial={variant.initial}
      whileInView={variant.animate}
      viewport={viewportOnce}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      style={{ rotateX: sRx, rotateY: sRy, transformStyle: 'preserve-3d', transformPerspective: 1200 }}
      className="perspective-1000"
    >
      <div className={`grid lg:grid-cols-12 gap-6 lg:gap-10 items-center ${flipped ? 'lg:[direction:rtl]' : ''}`}>
        {/* visual */}
        <div className="lg:col-span-5 [direction:ltr]" style={{ transform: 'translateZ(50px)' }}>
          <ProjectVisual project={project} hovered={hovered} />
        </div>

        {/* content */}
        <div className="lg:col-span-7 [direction:ltr]" style={{ transform: 'translateZ(30px)' }}>
          <ProjectContent project={project} index={index} />
        </div>
      </div>
    </motion.div>
  );
}

function ProjectVisual({ project, hovered }: { project: Project; hovered: boolean }) {
  return (
    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-strong group/visual">
      {/* gradient backdrop */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* mock UI */}
      <div className="absolute inset-0 p-5 flex flex-col">
        <div className="flex items-center gap-1.5 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="ml-auto font-mono text-[10px] text-white/40">{project.year}</span>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <div className="flex gap-3">
            <div className="w-1/3 glass rounded-xl p-3 flex flex-col gap-2">
              <div className="h-2 w-12 rounded-full bg-white/20" />
              <div className="text-2xl font-bold" style={{ color: project.accentColor }}>
                {project.results[0].value}
              </div>
              <div className="h-1 w-16 rounded-full bg-white/10" />
            </div>
            <div className="flex-1 glass rounded-xl p-3 flex flex-col gap-2">
              <div className="h-2 w-20 rounded-full bg-white/20" />
              {/* fake chart */}
              <div className="flex-1 flex items-end gap-1.5 pt-1">
                {[40, 65, 50, 80, 60, 90, 75, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={viewportOnce}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                    className="flex-1 rounded-t"
                    style={{ background: `linear-gradient(to top, ${project.accentColor}, transparent)` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 glass rounded-xl p-3 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: project.accentColor }} />
              <div className="h-1.5 w-24 rounded-full bg-white/20" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>
      </div>

      {/* hover overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center"
      >
        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-strong text-sm font-medium">
          View case study
          <ArrowUpRight size={16} />
        </span>
      </motion.div>

      {/* category badge */}
      <div className="absolute top-4 right-4">
        <span
          className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider glass-strong"
          style={{ color: project.accentColor }}
        >
          {project.category}
        </span>
      </div>
    </div>
  );
}

function ProjectContent({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-primary/70">0{index + 1}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        <span className="font-mono text-xs text-text-secondary">{project.category}</span>
      </div>

      <h3 className="text-3xl md:text-4xl font-bold leading-tight">
        {project.name}
      </h3>
      <p className="text-lg text-text-secondary -mt-2">{project.tagline}</p>

      <div className="grid sm:grid-cols-2 gap-4 mt-2">
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-2 text-primary">
            <Target size={16} />
            <span className="font-mono text-xs uppercase tracking-wider">Problem</span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{project.problem}</p>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-2 text-accent">
            <Layers size={16} />
            <span className="font-mono text-xs uppercase tracking-wider">Solution</span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{project.solution}</p>
        </div>
      </div>

      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">Key features</span>
        <ul className="mt-3 grid sm:grid-cols-2 gap-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-text-secondary">
              <Check size={15} className="text-success mt-0.5 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full text-xs font-mono glass text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* results */}
      <div className="grid grid-cols-3 gap-3 py-2">
        {project.results.map((r) => (
          <div key={r.label} className="text-center glass-card p-3">
            <div className="flex items-center justify-center gap-1 text-success mb-1">
              <TrendingUp size={14} />
            </div>
            <div className="text-xl font-bold gradient-text">{r.value}</div>
            <div className="text-[10px] uppercase tracking-wider text-text-secondary mt-1">
              {r.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="live"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-purple-accent text-white text-sm font-medium shadow-glow"
        >
          Live Demo
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="code"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10 hover:border-white/20 text-sm font-medium transition-colors"
        >
          <Github size={16} />
          GitHub
        </a>
      </div>
    </div>
  );
}
