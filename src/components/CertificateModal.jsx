import { Download } from 'lucide-react';
import Modal from './Modal.jsx';

export default function CertificateModal({ certificate, onClose }) {
  const isPdf = certificate?.file && /\.pdf$/i.test(certificate.file);

  return (
    <Modal open={Boolean(certificate)} onClose={onClose} titleId="certificate-modal-title" wide>
      {certificate && (
        <div>
          <div className="mb-6 pr-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint/70">{certificate.issuer}</p>
            <h2 id="certificate-modal-title" className="mt-2 font-display text-3xl text-text-primary sm:text-4xl">
              {certificate.title}
            </h2>
            <p className="mt-2 text-xs text-text-secondary">{certificate.date ?? 'Date to be added'}</p>
          </div>

          <div className="overflow-hidden rounded-xl border border-mint/10 bg-background">
            {isPdf ? (
              <iframe
                src={certificate.file}
                title={`Preview of ${certificate.title}`}
                className="h-[65vh] w-full"
              />
            ) : (
              <img
                src={certificate.file}
                alt={`Full-size certificate: ${certificate.title}`}
                className="mx-auto max-h-[65vh] w-auto max-w-full object-contain"
              />
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={certificate.file} download className="btn-primary text-sm">
              <Download size={15} aria-hidden="true" /> Download certificate
            </a>
            <a href={certificate.file} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
              Open in new tab
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
