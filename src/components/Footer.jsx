import { site, currentYear } from '../data/site.js';
import SocialIcon from './SocialIcon.jsx';

const quick = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-mint/10 bg-surface/30">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl text-text-primary">{site.name}</p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-mint/80">{site.title}</p>
          <ul className="mt-6 flex items-center gap-3" aria-label="Social profiles">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-mint/15 text-text-secondary transition-colors hover:border-mint hover:text-mint"
                >
                  <SocialIcon label={s.label} size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <p className="eyebrow mb-5">Quick navigation</p>
          <ul className="grid grid-cols-2 gap-3 text-sm text-text-secondary">
            {quick.map((q) => (
              <li key={q.id}>
                <a href={`#${q.id}`} className="transition-colors hover:text-mint">
                  {q.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-2xl italic leading-snug text-mint">
            Thoughtful software, built with care and a chemist&apos;s patience.
          </p>
        </div>
      </div>

      <div className="section-shell flex flex-col gap-2 border-t border-mint/10 py-6 text-xs text-text-secondary sm:flex-row sm:justify-between">
        <p>
          © {currentYear} {site.name}. All rights reserved.
        </p>
        <p>{site.brand} · {site.location}</p>
      </div>
    </footer>
  );
}
