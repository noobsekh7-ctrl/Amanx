import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Sparkles, Workflow } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#161B22] border border-[#2D3748] shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Image / Banner */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-[#0E1116]">
          <img
            src={project.thumbnail}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161B22] via-[#161B22]/60 to-transparent" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-[#0E1116]/80 text-[#9CA3AF] hover:text-[#F3F4F6] border border-[#212836] hover:border-[#F5A623] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-2.5 py-1 rounded bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-mono mb-2">
              {project.category.toUpperCase()} PROJECT
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F3F4F6]">{project.title}</h3>
            <p className="text-sm font-mono text-[#9CA3AF] mt-1">{project.tagline}</p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Detailed Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-[#2DD4BF] uppercase tracking-wider">
              System Overview & Architecture
            </h4>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              {project.detailedDescription || project.description}
            </p>
          </div>

          {/* Key Metrics / Outcomes */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="rounded-xl bg-[#0E1116] border border-[#212836] p-4 space-y-2">
              <h4 className="text-xs font-mono text-[#F5A623] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Performance & Results</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#F3F4F6]">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] flex-shrink-0 mt-0.5" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">
              Technologies & Integrations
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#F3F4F6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#212836]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5A623] to-[#FBBF24] text-[#0E1116] font-semibold text-sm hover:from-[#d98d13] hover:to-[#F5A623] transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E1116] hover:bg-[#1E2530] text-[#F3F4F6] border border-[#2D3748] hover:border-[#F5A623]/50 font-medium text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto text-sm font-mono text-[#9CA3AF] hover:text-[#F3F4F6] px-4 py-2"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
