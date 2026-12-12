import { motion } from 'framer-motion';

const chapters = [
  {
    year: 'Chapter I',
    title: 'The chemistry lab',
    text: 'My academic foundation was in Chemistry. Working through experiments taught me to be methodical, to question results and to keep looking when an answer did not fit.',
  },
  {
    year: 'Chapter II',
    title: 'A way of thinking',
    text: 'That training shaped my analytical and problem-solving mindset. I learned to break complicated problems into parts and to pay close attention to detail.',
  },
  {
    year: 'Chapter III',
    title: 'Discovering software',
    text: 'Curiosity led me to software development. I found that code was a new medium for the same kind of thinking: build, test, observe and improve.',
  },
  {
    year: 'Chapter IV',
    title: 'Building applications',
    text: 'I moved from learning to building. Personal projects and collaborative work with my team, Nova7, taught me how an idea becomes a working product that people can use.',
  },
  {
    year: 'Chapter V',
    title: 'Training and internship',
    text: 'Professional training through 3MTT and my frontend internship at AITS-HUB gave me structured, hands-on experience and the discipline of working on real requirements.',
  },
  {
    year: 'Chapter VI',
    title: 'Showcase and what comes next',
    text: 'Placing first in the 3MTT NextGen Showcase with HVolt was an important milestone. Today I am continuing to explore AI and to build technology that is genuinely useful.',
  },
];

export default function Journey() {
  return (
    <section id="story" className="relative border-y border-mint/10 bg-surface/40 py-24 sm:py-32">
      <div className="section-shell grid gap-16 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-6">Personal Story</p>
          <h2 className="section-title">
            From Chemistry <em className="italic text-mint">to Code.</em>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-text-secondary">
            How a background in the lab became a practice of building software.
          </p>
        </motion.div>

        <div className="lg:col-span-8">
          <ol className="space-y-12">
            {chapters.map((c, i) => (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className={`grid gap-3 border-l border-mint/15 pl-6 sm:grid-cols-[120px_1fr] sm:gap-8 sm:border-l-0 sm:pl-0 ${
                  i % 2 === 1 ? 'sm:ml-12' : ''
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{c.year}</p>
                <div>
                  <h3 className="font-display text-2xl text-text-primary sm:text-3xl">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{c.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
