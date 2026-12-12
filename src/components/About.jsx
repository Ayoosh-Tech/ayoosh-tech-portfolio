import { motion } from 'framer-motion';
import { GraduationCap, Code, Trophy, Brain, Layers } from 'lucide-react';

const paragraphs = [
  "I'm Aishat Ize Muhammed, a First-Class Chemistry graduate who transitioned into software development through curiosity, problem-solving and a passion for technology.",
  'My academic background shaped the way I approach challenges: analytically, creatively and with attention to detail.',
  "Today, I channel that mindset into building practical digital solutions, exploring modern technologies and continuously strengthening my software development skills.",
  "Through personal projects, collaborative development, professional training and my completed frontend internship at AITS-HUB, I've gained valuable hands-on experience turning ideas into functional applications.",
  "I'm particularly interested in building technology that creates meaningful impact.",
];

const achievements = [
  { icon: GraduationCap, value: 'First Class', label: 'BSc Chemistry, Honours' },
  { icon: Code, value: 'Completed', label: 'Frontend Internship, AITS-HUB' },
  { icon: Trophy, value: 'First Place', label: '3MTT NextGen Showcase' },
  { icon: Brain, value: 'AWS AI & ML', label: 'Learning and challenge completed' },
  { icon: Layers, value: 'Hands-on', label: 'Practical software development projects' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-6">About</p>
          <h2 className="section-title">
            More Than <em className="italic text-mint">Just Code.</em>
          </h2>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-gold/70 to-transparent" aria-hidden="true" />
        </motion.div>

        <div className="lg:col-span-7">
          <div className="space-y-6 text-base leading-relaxed text-text-secondary sm:text-lg">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={i === 0 ? 'text-lg text-text-primary sm:text-xl' : ''}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-mint/10 bg-mint/10 sm:grid-cols-2">
            {achievements.map(({ icon: Icon, value, label }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-start gap-4 bg-surface p-6 ${i === 4 ? 'sm:col-span-2' : ''}`}
              >
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-mint">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl text-text-primary">{value}</p>
                  <p className="mt-1 text-sm text-text-secondary">{label}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
