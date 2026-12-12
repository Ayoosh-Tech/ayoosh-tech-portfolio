import { useMemo, useState } from 'react';
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion';
import { projects, projectCategories } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Selected Work</p>
            <h2 className="section-title">
              Real problems.
              <br />
              <em className="italic text-mint">Meaningful solutions.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {projectCategories.map((c) => {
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
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  featured={project.featured}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {visible.length === 0 && (
          <p className="mt-10 text-center text-text-secondary">No projects in this category yet.</p>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
