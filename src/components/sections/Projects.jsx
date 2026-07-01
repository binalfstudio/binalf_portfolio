import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { PROJECTS, PROJECT_FILTERS } from '../../constants';
import { SectionWrapper, SectionHeader, GlassCard, variants } from '../ui';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <SectionWrapper id="projects" className="section-padding bg-white/[0.02]">
      <div className="section-container">
        <SectionHeader
          title="Featured Projects"
          subtitle="Selected work focused on modern UI, practical functionality, and a clean product feel."
          eyebrow="Portfolio"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard hover3d className="overflow-hidden p-0 group">
                  <div
                    className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} h-56`}
                  >
                    <div className="absolute inset-0 bg-black/25" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_28%)]" />
                    <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-4">
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90">
                        {project.category}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          project.status === 'Live'
                            ? 'border border-emerald-300/20 bg-emerald-400/15 text-emerald-100'
                            : 'border border-white/15 bg-slate-950/25 text-white/80'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="rounded-[28px] border border-white/10 bg-slate-950/30 p-5 backdrop-blur-md">
                        <div className="mb-3 flex items-center justify-between gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                            <span className="text-2xl font-display font-bold text-white">
                              {project.title.charAt(0)}
                            </span>
                          </div>
                          <span className="text-xs uppercase tracking-[0.25em] text-white/60">
                            {project.year}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-white/80">Product overview</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-display font-semibold text-white transition-all group-hover:gradient-text">
                      {project.title}
                    </h3>
                    <p className="mb-5 text-sm leading-7 text-gray-400">
                      {project.description}
                    </p>

                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mb-6 grid gap-3">
                      {project.highlights?.map((item) => (
                        <div key={item} className="flex items-center gap-3 text-sm text-gray-300">
                          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium glass-hover"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <FaGithub size={16} />
                        GitHub
                      </a>
                      {project.demo !== '#' ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 py-3 text-sm font-medium transition-all hover:from-primary/30 hover:to-secondary/30"
                          aria-label={`View ${project.title} live demo`}
                        >
                          <FaExternalLinkAlt size={14} />
                          Live Demo
                        </a>
                      ) : (
                        <span className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] py-3 text-sm font-medium text-gray-500">
                          Private Demo
                          <FaArrowRight size={12} />
                        </span>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
