import { motion } from 'framer-motion';
import { journey } from '../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="eyebrow mb-6">Experience</p>
          <h2 className="section-title">My Professional Journey</h2>
        </motion.div>

        <ol className="relative ml-3 border-l border-mint/15 sm:ml-6">
          {journey.map((step, i) => (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="relative pb-12 pl-8 last:pb-0 sm:pl-14"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-mint bg-background"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>

              <div className="grid gap-2 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint/80">{step.stage}</p>
                  <p className="mt-1 text-xs text-text-secondary">{step.date ?? 'Date to be added'}</p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-3xl text-text-primary">{step.title}</h3>
                  {step.organisation && (
                    <p className="mt-1 text-sm text-gold">{step.organisation}</p>
                  )}
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
