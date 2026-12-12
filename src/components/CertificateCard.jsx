import { Download, Eye, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import Placeholder from './Placeholder.jsx';

const categoryLabel = {
  'software-development': 'Software Development',
  'artificial-intelligence': 'Artificial Intelligence',
  'professional-training': 'Professional Training',
  internships: 'Internships',
  'awards-recognition': 'Awards & Recognition',
};

export default function CertificateCard({ certificate, onView, index = 0 }) {
  const { title, issuer, date, category, file, hasFile, description } = certificate;
  const isImage = hasFile && file && /\.(jpe?g|png|webp)$/i.test(file);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="card group flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-mint/30"
    >
      <button
        type="button"
        onClick={() => hasFile && onView(certificate)}
        disabled={!hasFile}
        aria-label={hasFile ? `View ${title}` : `${title}: placeholder, certificate not yet added`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-secondary disabled:cursor-default"
      >
        {isImage ? (
          <img
            src={file}
            alt={`Certificate: ${title}`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <Placeholder
            title={title}
            label={hasFile ? 'Document ready to preview' : 'Placeholder · certificate pending'}
          />
        )}
        {hasFile && (
          <span className="absolute inset-0 flex items-center justify-center bg-background/0 transition-colors duration-300 group-hover:bg-background/50">
            <span className="flex translate-y-2 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-background opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Eye size={15} aria-hidden="true" /> View
            </span>
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint/70">
          {categoryLabel[category] || category}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight text-text-primary">{title}</h3>
        <p className="mt-2 text-sm text-gold">{issuer}</p>
        <p className="mt-1 text-xs text-text-secondary">{date ?? 'Date to be added'}</p>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{description}</p>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {hasFile ? (
            <>
              <button
                type="button"
                onClick={() => onView(certificate)}
                className="inline-flex items-center gap-2 rounded-full border border-mint/25 px-4 py-2 text-sm text-text-primary transition-colors hover:border-mint hover:text-mint"
              >
                <Eye size={15} aria-hidden="true" /> View certificate
              </button>
              <a
                href={file}
                download
                className="inline-flex items-center gap-2 rounded-full border border-mint/25 px-4 py-2 text-sm text-text-primary transition-colors hover:border-mint hover:text-mint"
              >
                <Download size={15} aria-hidden="true" /> Download
              </a>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-mint/20 px-4 py-2 text-xs text-text-secondary">
              <Lock size={13} aria-hidden="true" /> Awaiting certificate file
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
