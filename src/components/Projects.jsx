import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Calendar, Github } from 'lucide-react';
import { PROFILE, PROJECT_CATEGORIES, PROJECTS } from '../data/resume';
import SectionHeading from './SectionHeading';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';
import TechBadge from './TechBadge';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-b border-[#ded6c8] bg-[#efe9df]/60 py-20 sm:py-24 dark:border-[#2a332d] dark:bg-[#161b17]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Systems built across AI agent orchestration, GraphQL travel platforms, role-based portals, and MERN productivity tools."
          />

          <div
            className="mb-12 inline-flex flex-wrap gap-1.5 rounded-xl border border-[#d6cdbc] bg-[#fcfaf6] p-1 dark:border-[#2a332d] dark:bg-[#19201b]"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'text-[#f7f3ec] dark:text-[#111512]'
                      : 'text-[#575049] hover:text-[#1c1917] dark:text-[#b2ab9f] dark:hover:text-[#f2ece1]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-lg bg-[#1b4332] dark:bg-[#74c69d]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1b4332]/40 hover:shadow-[0_18px_40px_-22px_rgba(27,67,50,0.28)] dark:border-[#2a332d] dark:bg-[#19201b] dark:hover:border-[#74c69d]/40"
              >
                <ProjectPreview type={project.previewType} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#b4532a] dark:text-[#e0a672]">
                        {project.index}
                      </span>
                      <span className="text-[#c9bfa9] dark:text-[#3b473f]">/</span>
                      <span className="text-xs font-medium text-[#575049] dark:text-[#b2ab9f]">
                        {project.category}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6f675e] dark:text-[#969084]">
                      <Calendar className="h-3 w-3" />
                      {project.date}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1c1917] transition-colors group-hover:text-[#1b4332] dark:text-[#f2ece1] dark:group-hover:text-[#74c69d]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#6f675e] dark:text-[#969084]">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#575049] dark:text-[#b2ab9f]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <TechBadge key={tech} name={tech} />
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="rounded-lg bg-[#efe9df] px-2.5 py-1 font-mono text-[11px] font-medium text-[#6f675e] dark:bg-[#111512] dark:text-[#969084]">
                        +{project.techStack.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-[#e3dbcd] pt-5 dark:border-[#2a332d]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#1b4332] transition-colors hover:text-[#b4532a] dark:text-[#74c69d] dark:hover:text-[#e0a672]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <a
                        href={project.repoUrl || PROFILE.links.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#ded6c8] bg-[#f7f3ec] px-2.5 py-1 text-xs font-medium text-[#575049] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#b2ab9f] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{project.repoUrl ? 'Code' : 'GitHub'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
