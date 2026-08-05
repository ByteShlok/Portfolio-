import { Suspense, lazy, useState, useCallback } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import AnimatedBackground from './components/AnimatedBackground';
import Loader from './components/Loader';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Hero from './sections/Hero';

const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const Services = lazy(() => import('./sections/Services'));
const Experience = lazy(() => import('./sections/Experience'));
// const GitHub = lazy(() => import('./sections/GitHub'));
const Contact = lazy(() => import('./sections/Contact'));

function SectionFallback() {
  return (
    <div className="py-32 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-primary animate-spin" />
    </div>
  );
}

function Portfolio() {
  useLenis();
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <BrowserRouter>
      <AnimatePresence>
        {!loaded && <Loader key="loader" onComplete={handleLoaded} />}
      </AnimatePresence>

      <Cursor />
      <ScrollProgress />
      <AnimatedBackground />

      <div
        className="relative"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <About />
            <Skills />
            <Projects />
            <Services />
            <Experience />
            {/* <GitHub /> */}
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return <Portfolio />;
}
