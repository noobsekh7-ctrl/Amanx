import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight, Plus, Sparkles, Workflow, Code, Eye, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'automation', label: 'AI & Automation' },
    { id: 'fullstack', label: 'Full-Stack Apps' },
    { id: 'ai', label: 'LLM Pipelines' },
    { id: 'api', label: 'APIs & Microservices' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#F5A623]">
              <span className="w-2 h-0.5 bg-[#F5A623]"></span>
              <span>03 // FEATURED BUILDS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
              Featured <span className="text-[#F5A623]">Projects</span>
            </h2>
            <p className="text-base text-[#9CA3AF] max-w-xl">
              Production web applications, custom API pipelines, and autonomous workflows designed for scale and reliability.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#161B22] border border-[#212836] self-start md:self-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  id={`project-filter-${cat.id}`}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                    isActive
                      ? 'bg-[#F5A623] text-[#0E1116] font-bold shadow-md shadow-[#F5A623]/20'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#0E1116]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative rounded-2xl bg-[#161B22] border border-[#212836] hover:border-[#F5A623]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#F5A623]/10"
              >
                {/* Thumbnail Container */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0E1116]">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161B22] via-[#161B22]/30 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#0E1116]/90 backdrop-blur-sm border border-[#212836] text-[11px] font-mono text-[#F5A623] font-medium uppercase">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick Detail Trigger Overlay */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="absolute top-3 right-3 p-2 rounded-lg bg-[#0E1116]/80 text-[#9CA3AF] hover:text-[#F5A623] hover:bg-[#0E1116] border border-[#212836] transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="View project details & architecture"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Content Area */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[#F3F4F6] group-hover:text-[#F5A623] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-[#0E1116] border border-[#212836] text-[11px] font-mono text-[#9CA3AF] group-hover:border-[#2D3748]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-3 pt-3 border-t border-[#212836]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#F5A623] hover:text-[#FBBF24] transition-colors"
                      >
                        <span>Details & Metrics</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2 ml-auto">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-[#0E1116] hover:bg-[#1E2530] text-[#9CA3AF] hover:text-white border border-[#212836] transition-colors"
                            aria-label={`View ${project.title} GitHub repository`}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-[#0E1116] hover:bg-[#1E2530] text-[#9CA3AF] hover:text-[#2DD4BF] border border-[#212836] transition-colors"
                            aria-label={`View ${project.title} live demo`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* "Add Project" Placeholder Card for Future Entries */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border-2 border-dashed border-[#2D3748] hover:border-[#F5A623]/60 bg-[#161B22]/40 hover:bg-[#161B22]/80 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4 transition-all duration-300 min-h-[360px] group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#0E1116] border border-[#212836] group-hover:border-[#F5A623] flex items-center justify-center text-[#F5A623] transition-all group-hover:scale-110 shadow-lg shadow-black/40">
              <Plus className="w-7 h-7" />
            </div>

            <div className="space-y-1.5 max-w-xs">
              <h3 className="text-lg font-bold text-[#F3F4F6] group-hover:text-[#F5A623] transition-colors">
                Your Next Project
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Have a web application, API integration, or n8n workflow pipeline in mind? Let's engineer it together.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E1116] hover:bg-[#F5A623] text-[#F5A623] hover:text-[#0E1116] border border-[#F5A623]/40 hover:border-[#F5A623] text-xs font-mono font-semibold transition-all duration-200"
            >
              <span>Initiate Build Request</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Detailed Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
