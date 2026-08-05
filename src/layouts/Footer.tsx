import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { scrollToSection } from '../hooks/useLenis';

export default function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const socials = [
    { icon: Github, href: 'https://github.com/ByteShlok', label: 'GitHub' },
    { icon: Linkedin, href: 'www.linkedin.com/in/shlok-thete-2a6a51310', label: 'LinkedIn' },
    // { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: 'mailto:shlokthete03@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative border-t border-white/5 mt-32">
      <div className="absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" />
      <div className="container-max section-pad py-16 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <button
              onClick={() => scrollToSection('#home')}
              className="font-display text-2xl font-bold mb-2"
              data-cursor="top"
            >
              Shlok<span className="text-primary"></span>Thete
            </button>
            <p className="text-text-secondary text-sm">
              Building digital experiences that scale.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                data-cursor={s.label}
                className="grid place-items-center w-11 h-11 rounded-xl glass hover:border-primary/40 transition-colors group"
              >
                <s.icon
                  size={18}
                  className="text-text-secondary group-hover:text-white transition-colors"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} Shlok Thete. Crafted with care.</p>
          <p className="font-mono text-xs">Designed & built from scratch.</p>
        </div>
      </div>

      {/* back to top */}
      <motion.button
        onClick={() => scrollToSection('#home')}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: show ? 1 : 0,
          scale: show ? 1 : 0.6,
          pointerEvents: show ? 'auto' : 'none',
        }}
        whileHover={{ y: -3 }}
        data-cursor="top"
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-[130] grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-purple-accent text-white shadow-glow"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}
