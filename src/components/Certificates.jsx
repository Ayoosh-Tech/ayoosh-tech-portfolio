import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { certificates, certificateCategories } from '../data/certificates.js';
import CertificateCard from './CertificateCard.jsx';
import CertificateModal from './CertificateModal.jsx';

export default function Certificates() {
  const [filter, setFilter] = useState('all');
  const [viewing, setViewing] = useState(null);

  const visible = useMemo(
    () => (filter === 'all' ? certificates : certificates.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <section id="certificates" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Certificates & Credentials</p>
            <h2 className="section-title">
              Credentials that reflect <em className="italic text-mint">my growth.</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div role="group" aria-label="Filter certificates by category" className="flex flex-wrap gap-2">
              {certificateCategories.map((c) => {
                const active = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                      active
                        ? 'border-mint bg-mint text-background'
                        : 'border-mint/20 text-text-secondary hover:border-mint/50 hover:text-text-primary'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <LayoutGroup>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((cert, i) => (
                <CertificateCard key={cert.id} certificate={cert} index={i} onView={setViewing} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {visible.length === 0 && (
          <p className="mt-10 text-center text-text-secondary">No credentials in this category yet.</p>
        )}

        <p className="mt-10 text-xs text-text-secondary">
          Select any credential to preview it, or download the original file. Credentials are grouped by subject
          to make the collection easier to explore.
        </p>
      </div>

      <CertificateModal certificate={viewing} onClose={() => setViewing(null)} />
    </section>
  );
}
