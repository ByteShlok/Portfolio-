import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { useTyping } from '../hooks/useTyping';
import { scrollToSection } from '../hooks/useLenis';
import { skillChips } from '../data/portfolio';

const HeroScene = lazy(() => import('../components/HeroScene'));

const roles = [
  'Full Stack Developer',
  'Python Developer',
  'React Developer',
  'Backend Engineer',
  'AI Enthusiast',
];

function ScrollIndicator() {
  return (
    <motion.button
      onClick={() => scrollToSection('#journey')}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
      data-cursor="scroll"
      aria-label="Scroll to explore"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-secondary group-hover:text-white transition-colors">
        Scroll
      </span>
      <span className="relative w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5 overflow-hidden">
        <motion.span
          animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-2 rounded-full bg-gradient-to-b from-primary to-accent"
        />
      </span>
    </motion.button>
  );
}

export default function Hero() {
  const typed = useTyping(roles);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden pt-28 pb-20"
    >
      {/* 3D scene as background layer */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        {/* gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="container-max section-pad relative z-10 grid lg:grid-cols-12 gap-8 items-center">
        {/* left: content */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="inline-flex items-center gap-2 self-start glass rounded-full px-4 py-2"
          >
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-slow" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-text-secondary">
              Open to opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.6rem] sm:text-6xl lg:text-7xl font-bold leading-[1.02] text-shadow-glow"
          >
            Building Digital
            <br />
            <span className="gradient-text">Experiences</span>
            <br />
            That Scale.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="flex items-center gap-3 text-xl md:text-2xl font-mono"
          >
            <span className="text-text-secondary">{'>'}</span>
            <span className="text-white font-medium">{typed}</span>
            <span className="w-[2px] h-7 bg-accent animate-blink" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl"
          >
            I'm Shlok Thete — a full stack engineer crafting performant web apps,
            scalable backends. I turn ambiguous problems
            into shipped, measurable software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="button"
              onClick={() => scrollToSection('#projects')}
              cursor="view"
              ariaLabel="View projects"
            >
              <span className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-purple-accent text-white font-medium shadow-glow overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-purple-accent to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => {
                e?.preventDefault();
                scrollToSection('#contact');
              }}
              cursor="hire"
              ariaLabel="Hire me"
            >
              <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass border border-white/10 hover:border-primary/40 text-white font-medium transition-colors">
                <Sparkles size={16} className="text-accent" />
                Hire Me
              </span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="/resume.pdf"
              download
              target="_blank"
              rel="noopener"
              cursor="download"
              ariaLabel="Download resume"
            >
              <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-text-secondary hover:text-white font-medium transition-colors">
                <Download size={16} />
                Resume
              </span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-secondary">
              Stack
            </span>
            {skillChips.slice(0, 8).map((s) => (
              <span
                key={s.name}
                className="inline-flex items-center gap-1.5 text-xs text-text-secondary"
              >
                <s.icon className="text-primary/80" size={14} />
                {s.name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* right: floating code window (parallax) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 hidden lg:block"
        >
          <CodeWindow />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

function CodeWindow() {
  const lines = [
    { t: 'const', c: 'text-purple-accent' },
    { t: 'developer', c: 'text-accent' },
    { t: '=', c: 'text-text-secondary' },
    { t: '{', c: 'text-text-secondary' },
  ];

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="glass-strong rounded-2xl overflow-hidden shadow-premium"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
        <span className="w-3 h-3 rounded-full bg-red-400/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <span className="w-3 h-3 rounded-full bg-green-400/80" />
        <span className="ml-3 text-xs font-mono text-text-secondary">developer.ts</span>
      </div>
      <div className="p-5 font-mono text-sm leading-relaxed">
        <div className="flex gap-4">
          <div className="text-text-secondary/40 select-none text-right">
            {Array.from({ length: 11 }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <div className="space-y-1">
            <div>
              <span className="text-purple-accent">const</span>{' '}
              <span className="text-accent">developer</span>{' '}
              <span className="text-text-secondary">=</span>{' '}
              <span className="text-text-secondary">{'{'}</span>
            </div>
            <div className="pl-4">
              <span className="text-primary">name</span>
              <span className="text-text-secondary">:</span>{' '}
              <span className="text-success">'Shlok Thete'</span>
              <span className="text-text-secondary">,</span>
            </div>
            <div className="pl-4">
              <span className="text-primary">role</span>
              <span className="text-text-secondary">:</span>{' '}
              <span className="text-success">'Full Stack Engineer'</span>
              <span className="text-text-secondary">,</span>
            </div>
            <div className="pl-4">
              <span className="text-primary">stack</span>
              <span className="text-text-secondary">:</span>{' '}
              <span className="text-text-secondary">[</span>
            </div>
            <div className="pl-8 text-success">
              'React', 'Python', 'Node', 'AWS'
            </div>
            <div className="pl-4">
              <span className="text-text-secondary">],</span>
            </div>
            <div className="pl-4">
              <span className="text-primary">shipping</span>
              <span className="text-text-secondary">:</span>{' '}
              <span className="text-purple-accent">true</span>
              <span className="text-text-secondary">,</span>
            </div>
            <div>
              <span className="text-text-secondary">{'}'}</span>
            </div>
            <div className="pt-2">
              <span className="text-text-secondary/60">{'// open to new opportunities'}</span>
              <span className="w-[6px] h-4 bg-accent inline-block align-middle ml-1 animate-blink" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
