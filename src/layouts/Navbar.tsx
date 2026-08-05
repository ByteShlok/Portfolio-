import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/portfolio';
import { scrollToSection } from '../hooks/useLenis';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // active section detection
      const sections = navLinks.map((l) => l.href);
      let current = '#home';
      for (const id of sections) {
        const el = document.querySelector(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id;
            break;
          }
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[150] transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-background/70 backdrop-blur-xl border-b border-white/5'
            : 'py-6 bg-transparent'
        }`}
      >
        <nav className="section-pad flex items-center justify-between">
          <button
            onClick={() => go('#home')}
            className="group flex items-center gap-2.5"
            data-cursor="home"
            aria-label="Go to top"
          >
            <span className="relative grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-purple-accent text-white font-display font-bold text-sm shadow-glow transition-transform group-hover:scale-110">
              S
            </span>
            <span className="font-display font-semibold text-lg tracking-tight hidden sm:block">
              Shlok<span className="text-primary">.</span>
            </span>
          </button>

          {/* desktop nav */}
          <ul className="hidden lg:flex items-center gap-1 glass rounded-full px-2 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => go(link.href)}
                  data-cursor={link.label}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    active === link.href ? 'text-white' : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-purple-accent/20 border border-white/10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <button
              onClick={() => go('#contact')}
              data-cursor="say hi"
              className="group relative px-5 py-2.5 rounded-full text-sm font-medium overflow-hidden bg-white/5 border border-white/10 hover:border-primary/40 transition-colors"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse-slow" />
                Available
              </span>
            </button>
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-xl glass"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[140] lg:hidden bg-background/95 backdrop-blur-2xl flex flex-col"
          >
            <div className="flex-1 flex flex-col items-center justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  onClick={() => go(link.href)}
                  className={`text-3xl font-display font-semibold py-2 ${
                    active === link.href ? 'gradient-text' : 'text-text-secondary'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <div className="pb-10 text-center">
              <p className="text-text-secondary text-sm mb-2">Let's build something great.</p>
              <button
                onClick={() => go('#contact')}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-purple-accent text-white font-medium"
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
