import { motion } from 'framer-motion';
import { Code, Globe } from 'lucide-react';
import * as Si from 'react-icons/si';
import * as Vsc from 'react-icons/vsc';
import { skillGroups, capabilities } from '../data/skills.js';

const iconMap = {
  html5: Si.SiHtml5,
  css3: Si.SiCss3,
  javascript: Si.SiJavascript,
  react: Si.SiReact,
  tailwind: Si.SiTailwindcss,
  vite: Si.SiVite,
  nodejs: Si.SiNodedotjs,
  express: Si.SiExpress,
  mongodb: Si.SiMongodb,
  postgresql: Si.SiPostgresql,
  api: Globe,
  git: Si.SiGit,
  github: Si.SiGithub,
  vscode: Vsc.VscVscode,
  terminal: Vsc.VscTerminalBash,
  netlify: Si.SiNetlify,
  vercel: Si.SiVercel,
  render: Si.SiRender,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="eyebrow mb-6">Technical Skills</p>
          <h2 className="section-title">The tools I build with.</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="card p-6 sm:p-7"
            >
              <h3 className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-mint/80">
                <Code size={14} aria-hidden="true" />
                {group.label}
              </h3>
              <ul className="grid grid-cols-2 gap-3">
                {group.items.map((item) => {
                  const Icon = iconMap[item.icon] || Code;
                  return (
                    <li
                      key={item.name}
                      className="group flex items-center gap-3 rounded-xl border border-mint/10 bg-background/40 px-3 py-3 transition-colors duration-300 hover:border-mint/30"
                    >
                      <Icon size={18} className="shrink-0 text-text-secondary transition-colors group-hover:text-mint" aria-hidden="true" />
                      <span className="text-sm text-text-primary">{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {capabilities.map((c) => (
            <span
              key={c}
              className="rounded-full border border-mint/20 px-4 py-2 text-sm text-text-secondary"
            >
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
