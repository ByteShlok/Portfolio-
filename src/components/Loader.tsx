import { useEffect, useState } from 'react';

const phases = [
  'Initializing experience',
  'Compiling shaders',
  'Loading particles',
  'Calibrating scroll',
  'Entering',
];

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      const t = setTimeout(onComplete, 300);
      return () => clearTimeout(t);
    }

    let raf = 0;
    let start = 0;
    const duration = 2200;

    const tick = (t: number) => {
      if (!start) start = t;
      const elapsed = t - start;
      const p = Math.min(100, (elapsed / duration) * 100);
      setProgress(p);
      setPhase(Math.min(phases.length - 1, Math.floor((p / 100) * phases.length)));
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-background">
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
      <div className="relative flex flex-col items-center gap-6 w-[280px]">
        <div className="font-display text-5xl font-bold gradient-text">
          {Math.round(progress)}<span className="text-2xl">%</span>
        </div>
        <div className="h-px w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary via-accent to-purple-accent transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary h-4">
          {phases[phase]}
          <span className="animate-blink">_</span>
        </div>
      </div>
    </div>
  );
}
