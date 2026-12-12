import { motion } from 'framer-motion';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Journey from '../components/Journey.jsx';
import Certificates from '../components/Certificates.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Subtle background movement */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed -left-1/4 -top-1/4 -z-10 h-[150vh] w-[150vw] opacity-60"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(16,185,129,0.07), transparent 45%), radial-gradient(circle at 75% 70%, rgba(167,243,208,0.04), transparent 40%)',
        }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Journey />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
