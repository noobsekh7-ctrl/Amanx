import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { RESUME_TIMELINE } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';

export const Resume: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'experience' | 'education'>('all');

  const filteredItems = filterType === 'all'
    ? RESUME_TIMELINE
    : RESUME_TIMELINE.filter(item => item.type === filterType);

  return (
    <section id="resume" className="py-20 lg:py-28 relative scroll-mt-20 bg-[#0A0D12]/60 border-y border-[#1B212D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#F5A623]">
              <span className="w-2 h-0.5 bg-[#F5A623]"></span>
              <span>04 // CAREER & EDUCATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
              Experience & <span className="text-[#F5A623]">Resume</span>
            </h2>
            <p className="text-base text-[#9CA3AF] max-w-xl">
              Proven track record of engineering scalable frontend interfaces, microservice backends, and autonomous AI automation pipelines.
            </p>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Toggle */}
            <div className="flex p-1 rounded-xl bg-[#161B22] border border-[#212836]">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  filterType === 'all'
                    ? 'bg-[#F5A623] text-[#0E1116] font-bold'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilterType('experience')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  filterType === 'experience'
                    ? 'bg-[#F5A623] text-[#0E1116] font-bold'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => setFilterType('education')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  filterType === 'education'
                    ? 'bg-[#F5A623] text-[#0E1116] font-bold'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Education
              </button>
            </div>

            {/* Download Button */}
            <button
              type="button"
              id="btn-download-resume"
              onClick={() => setIsResumeModalOpen(true)}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161B22] hover:bg-[#202734] border border-[#F5A623]/40 hover:border-[#F5A623] text-[#F5A623] hover:text-[#FBBF24] text-xs sm:text-sm font-mono font-semibold transition-all shadow-md shadow-black/30 active:scale-95"
            >
              <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Download Resume (PDF)</span>
            </button>
          </div>
        </div>

        {/* Vertical Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central / Left Line */}
          <div className="absolute top-2 bottom-2 left-4 sm:left-8 w-0.5 bg-gradient-to-b from-[#F5A623] via-[#2DD4BF] to-[#212836]" />

          <div className="space-y-10">
            {filteredItems.map((item, index) => {
              const isExperience = item.type === 'experience';
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-12 sm:pl-20 group"
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute left-2 sm:left-6 -translate-x-1/2 top-1.5 w-6 h-6 rounded-full bg-[#0E1116] border-2 border-[#F5A623] group-hover:border-[#2DD4BF] flex items-center justify-center transition-colors shadow-md shadow-black">
                    <div className="w-2 h-2 rounded-full bg-[#F5A623] group-hover:bg-[#2DD4BF] transition-colors" />
                  </div>

                  {/* Entry Card */}
                  <div className="rounded-2xl bg-[#161B22] border border-[#212836] group-hover:border-[#2D3748] p-6 sm:p-7 space-y-4 shadow-xl transition-all duration-200">
                    {/* Header: Date + Role + Organization */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#212836] pb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`p-1 rounded-md text-xs font-mono ${
                              isExperience
                                ? 'bg-[#F5A623]/10 text-[#F5A623]'
                                : 'bg-[#2DD4BF]/10 text-[#2DD4BF]'
                            }`}
                          >
                            {isExperience ? (
                              <Briefcase className="w-3.5 h-3.5 inline mr-1" />
                            ) : (
                              <GraduationCap className="w-3.5 h-3.5 inline mr-1" />
                            )}
                            {item.type.toUpperCase()}
                          </span>
                          <span className="text-xs font-mono text-[#6B7280]">·</span>
                          <span className="text-xs font-mono text-[#9CA3AF] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#6B7280]" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-[#F3F4F6] group-hover:text-white transition-colors">
                          {item.role}
                        </h3>
                        <p className="text-sm font-mono text-[#F5A623] font-medium pt-0.5">
                          {item.organization}
                        </p>
                      </div>

                      {/* Period Badge */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#2DD4BF] self-start sm:self-center">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[#9CA3AF] leading-relaxed">
                      {item.description}
                    </p>

                    {/* Key Highlights */}
                    {item.highlights && item.highlights.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {item.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#D1D5DB]">
                            <span className="text-[#F5A623] font-bold mt-0.5">▸</span>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Skill Tags */}
                    {item.skills && item.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#212836]">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded bg-[#0E1116] border border-[#212836] text-[11px] font-mono text-[#9CA3AF]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Resume Document Viewer Modal */}
      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
    </section>
  );
};
