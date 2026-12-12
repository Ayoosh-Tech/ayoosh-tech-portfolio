import { ArrowUpRight, Award, Clock, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import Placeholder from './Placeholder.jsx';
import SocialIcon from './SocialIcon.jsx';

const statusLabel = {
  deployed: { text: 'Live', tone: 'text-mint border-mint/40' },
  'in-development': { text: 'In development', tone: 'text-gold border-gold/40' },
  concept: { text: 'Concept', tone: 'text-text-secondary border-text-secondary/40' },
};

export default function ProjectCard({ project, onOpen, index = 0, featured = false }) {
  const status = statusLabel[project.status] || statusLabel.concept;
  const hasImage = Boolean(project.image);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`card group flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-mint/30 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-secondary text-left"
        aria-label={`View details for ${project.name}`}
      >
        {hasImage ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
            <Placeholder title={project.name} label={`${project.subtitle} · artwork coming soon`} />
          </div>
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" aria-hidden="true" />
        <span className={`absolute left-4 top-4 rounded-full border bg-background/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur ${status.tone}`}>
          {status.text === 'In development' ? <Clock size={10} className="mr-1 inline" aria-hidden="true" /> : null}
          {status.text}
        </span>
        {project.award && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-[11px] text-gold backdrop-blur">
            <Award size={12} aria-hidden="true" /> Award winner
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint/70">{project.subtitle}</p>
        <h3 className={`mt-2 font-display text-text-primary ${featured ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.summary}</p>

        {project.award && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-gold/25 bg-gold/5 p-3 text-xs text-gold">
            <Award size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            {project.award}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-mint/5 px-3 py-1 text-[11px] text-mint/90">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-full border border-mint/25 px-4 py-2 text-sm text-text-primary transition-colors hover:border-mint hover:text-mint"
          >
            <Eye size={15} aria-hidden="true" /> Details
          </button>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-mint"
            >
              Live demo <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="rounded-full border border-dashed border-mint/15 px-4 py-2 text-xs text-text-secondary">
              {project.status === 'concept' ? 'Concept stage' : 'Live link coming soon'}
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              className="inline-flex items-center gap-2 rounded-full border border-mint/25 px-4 py-2 text-sm text-text-primary transition-colors hover:border-mint hover:text-mint"
            >
              <SocialIcon label="GitHub" size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
