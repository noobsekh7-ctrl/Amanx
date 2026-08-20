import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  Workflow,
  Server,
  Layers,
  Sparkles,
  Bot,
  Terminal,
  Radio,
  Share2,
  Cpu,
  Boxes,
  Database,
  Palette,
  GitBranch,
  Layout,
  Network,
  Atom,
  FileCode,
  Code2,
  Check,
  Info
} from 'lucide-react';
import { BUILD_SKILLS, AUTOMATE_SKILLS } from '../data/portfolioData';
import { SkillItem } from '../types';

export const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const getSkillIcon = (iconName: string, className: string = 'w-4 h-4') => {
    switch (iconName) {
      case 'Atom':
        return <Atom className={className} />;
      case 'Server':
        return <Server className={className} />;
      case 'FileCode':
        return <FileCode className={className} />;
      case 'Code2':
        return <Code2 className={className} />;
      case 'Layout':
        return <Layout className={className} />;
      case 'Network':
        return <Network className={className} />;
      case 'Database':
        return <Database className={className} />;
      case 'Palette':
        return <Palette className={className} />;
      case 'GitBranch':
        return <GitBranch className={className} />;
      case 'Cpu':
        return <Cpu className={className} />;
      case 'Workflow':
        return <Workflow className={className} />;
      case 'Bot':
        return <Bot className={className} />;
      case 'Terminal':
        return <Terminal className={className} />;
      case 'Radio':
        return <Radio className={className} />;
      case 'Share2':
        return <Share2 className={className} />;
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Boxes':
        return <Boxes className={className} />;
      default:
        return <Code className={className} />;
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative scroll-mt-20 bg-[#0A0D12]/60 border-y border-[#1B212D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#2DD4BF]">
            <span className="w-2 h-0.5 bg-[#2DD4BF]"></span>
            <span>02 // TECHNICAL ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
            Skills & <span className="text-[#2DD4BF]">Tooling</span>
          </h2>
          <p className="text-base text-[#9CA3AF] max-w-2xl">
            Two complementary domains: building robust, interactive frontend & backend web applications, and orchestrating intelligent, automated AI workflows.
          </p>
        </div>

        {/* Two Side-by-Side Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Panel 1: Build (Web Development) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-[#161B22] border border-[#212836] p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            {/* Ambient Background Accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F5A623]/5 blur-[80px] pointer-events-none rounded-full" />

            <div>
              {/* Panel Header */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#212836]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623]">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F3F4F6]">Build</h3>
                    <p className="text-xs font-mono text-[#F5A623]">Web Development & Systems</p>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#0E1116] border border-[#212836] text-[#9CA3AF]">
                  10 Core Techs
                </span>
              </div>

              {/* Skills Chips Grid */}
              <div className="flex flex-wrap gap-2.5">
                {BUILD_SKILLS.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      id={`skill-chip-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                        isSelected
                          ? 'bg-[#F5A623] text-[#0E1116] font-bold shadow-lg shadow-[#F5A623]/25 scale-105'
                          : 'bg-[#0E1116] hover:bg-[#1C232E] text-[#F3F4F6] border border-[#212836] hover:border-[#F5A623]/60 hover:text-[#F5A623]'
                      }`}
                    >
                      <span className={isSelected ? 'text-[#0E1116]' : 'text-[#F5A623]'}>
                        {getSkillIcon(skill.iconName)}
                      </span>
                      <span>{skill.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#0E1116]/20 text-[#0E1116]'
                            : 'bg-[#161B22] text-[#6B7280] group-hover:text-[#9CA3AF]'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel Summary Footnote */}
            <div className="mt-8 pt-4 border-t border-[#212836] text-xs font-mono text-[#9CA3AF] flex items-center justify-between">
              <span>Stack: Full-Stack JavaScript & TypeScript</span>
              <span className="text-[#F5A623]">Modern & Typed</span>
            </div>
          </motion.div>

          {/* Panel 2: Automate (AI & Workflows) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl bg-[#161B22] border border-[#212836] p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            {/* Ambient Background Accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#2DD4BF]/5 blur-[80px] pointer-events-none rounded-full" />

            <div>
              {/* Panel Header */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#212836]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 flex items-center justify-center text-[#2DD4BF]">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F3F4F6]">Automate</h3>
                    <p className="text-xs font-mono text-[#2DD4BF]">AI & Autonomous Workflows</p>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#0E1116] border border-[#212836] text-[#9CA3AF]">
                  8 Core Tools
                </span>
              </div>

              {/* Skills Chips Grid */}
              <div className="flex flex-wrap gap-2.5">
                {AUTOMATE_SKILLS.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      id={`skill-chip-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] ${
                        isSelected
                          ? 'bg-[#2DD4BF] text-[#0E1116] font-bold shadow-lg shadow-[#2DD4BF]/25 scale-105'
                          : 'bg-[#0E1116] hover:bg-[#1C232E] text-[#F3F4F6] border border-[#212836] hover:border-[#2DD4BF]/60 hover:text-[#2DD4BF]'
                      }`}
                    >
                      <span className={isSelected ? 'text-[#0E1116]' : 'text-[#2DD4BF]'}>
                        {getSkillIcon(skill.iconName)}
                      </span>
                      <span>{skill.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#0E1116]/20 text-[#0E1116]'
                            : 'bg-[#161B22] text-[#6B7280] group-hover:text-[#9CA3AF]'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel Summary Footnote */}
            <div className="mt-8 pt-4 border-t border-[#212836] text-xs font-mono text-[#9CA3AF] flex items-center justify-between">
              <span>Engines: n8n · OpenAI · Webhooks · Python</span>
              <span className="text-[#2DD4BF]">Autonomous & Real-Time</span>
            </div>
          </motion.div>
        </div>

        {/* Selected Skill Detail Banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 10, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-xl bg-[#161B22] border border-[#2D3748] p-5 flex items-start justify-between gap-4 shadow-lg"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2.5 rounded-lg border ${
                    selectedSkill.category === 'build'
                      ? 'bg-[#F5A623]/10 border-[#F5A623]/40 text-[#F5A623]'
                      : 'bg-[#2DD4BF]/10 border-[#2DD4BF]/40 text-[#2DD4BF]'
                  }`}
                >
                  {getSkillIcon(selectedSkill.iconName, 'w-5 h-5')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#F3F4F6]">{selectedSkill.name}</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#0E1116] text-[#9CA3AF]">
                      Proficiency: {selectedSkill.level}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1 leading-relaxed">
                    {selectedSkill.description}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs font-mono text-[#6B7280] hover:text-[#F3F4F6] px-2 py-1 rounded bg-[#0E1116] border border-[#212836]"
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
