import { motion } from 'framer-motion';
import { Download, ArrowDownRight } from 'lucide-react';
import { site } from '../data/site.js';
import SocialIcon from './SocialIcon.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Illustrated profile character supplied by Aishat.
function HeroIllustration() {
  return (
    <div className="profile-character-wrap mx-auto w-full max-w-[390px]">
      <div className="profile-character-halo" aria-hidden="true" />
      <img
        src="/images/profile/ayoosh-avatar.png"
        alt="Illustrated profile character representing the portfolio owner"
        //className="profile-character relative z-10 mx-auto h-auto w-full object-contain"//
        className="profile-character relative z-10 mx-auto aspect-square w-72 rounded-full border-4 border-emerald-500/70 bg-emerald-950/30 object-cover object-center shadow-[0_0_35px_rgba(16,185,129,0.25)]"
      />
      <p className="relative z-10 mt-2 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-mint/70">
        Ayoosh-Tech · Software Developer
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 lg:pt-20">
      <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-surface/60 px-4 py-1.5 text-xs text-mint">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {site.status}
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="eyebrow mt-8"
          >
            {site.name.toUpperCase()}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-4 font-display text-5xl leading-[0.98] text-text-primary sm:text-6xl lg:text-7xl"
          >
            Building thoughtful digital experiences that{' '}
            <em className="font-display italic text-mint">solve real problems.</em>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            I&apos;m a software developer passionate about creating meaningful digital solutions. I enjoy transforming
            ideas into functional applications, exploring emerging technologies and building experiences that make
            everyday problems easier to solve.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a href="#experience" className="btn-ghost">
              Discover My Journey
            </a>
            <a href={site.cvPath} download className="btn-ghost">
              <Download size={16} aria-hidden="true" />
              Download My CV
            </a>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-10 flex items-center gap-3"
            aria-label="Social profiles"
          >
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${s.label} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-mint/15 text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-mint hover:text-mint"
                >
                  <SocialIcon label={s.label} />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="lg:col-span-5 lg:justify-self-end"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
