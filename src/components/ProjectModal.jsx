import { ArrowUpRight, Award } from 'lucide-react';
import Modal from './Modal.jsx';
import Placeholder from './Placeholder.jsx';
import SocialIcon from './SocialIcon.jsx';

export default function ProjectModal({ project, onClose }) {
  return (
    <Modal open={Boolean(project)} onClose={onClose} titleId="project-modal-title" wide>
      {project && (
        <div className="grid gap-8 md:grid-cols-5">
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-mint/10 md:col-span-3">
            {project.image ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <Placeholder title={project.name} label="Screenshot coming soon" />
            )}
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint/70">{project.subtitle}</p>
            <h2 id="project-modal-title" className="mt-2 font-display text-4xl text-text-primary">
              {project.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">{project.description}</p>

            {project.award && (
              <p className="mt-5 flex items-start gap-2 rounded-xl border border-gold/25 bg-gold/5 p-3 text-xs text-gold">
                <Award size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                {project.award}
              </p>
            )}

            {project.id === 'hvolt' && (
              <figure className="mt-5 overflow-hidden rounded-xl border border-gold/25">
                <img
                  src="/images/awards/hvolt-first-place.jpg"
                  alt="3MTT NextGen Knowledge Showcase results poster showing HVolt in first place"
                  className="h-auto w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="border-t border-gold/20 px-3 py-2 text-xs text-text-secondary">
                  First-place recognition · 3MTT NextGen Knowledge Showcase Project 2.0
                </figcaption>
              </figure>
            )}

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((t) => (
                <li key={t} className="rounded-full bg-mint/5 px-3 py-1 text-[11px] text-mint/90">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm"
                >
                  Live demo <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
                  <SocialIcon label="GitHub" size={14} /> GitHub
                </a>
              )}
              {!project.liveUrl && (
                <p className="text-xs text-text-secondary">
                  {project.status === 'concept'
                    ? 'This project is at concept stage.'
                    : 'A live link will be added when available.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
