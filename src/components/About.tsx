import React from 'react';
import { motion } from 'motion/react';
import { Zap, Globe, Layers, Activity, CheckCircle, Terminal, Cpu, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, QUICK_FACTS } from '../data/portfolioData';

export const About: React.FC = () => {
  const getFactIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#F5A623]" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#2DD4BF]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#F5A623]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#2DD4BF]" />;
      default:
        return <Zap className="w-5 h-5 text-[#F5A623]" />;
    }
  };

  return (
    <section id="about" className="py-20 lg:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#F5A623]">
            <span className="w-2 h-0.5 bg-[#F5A623]"></span>
            <span>01 // PROFILE & BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
            About <span className="text-[#F5A623]">AmanX</span>
          </h2>
          <p className="text-base text-[#9CA3AF] max-w-2xl">
            A developer who thinks in complete workflows — building both user-facing applications and the autonomous backend engines that power them.
          </p>
        </div>

        {/* Main Grid: Avatar & Bio + Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Monogram Avatar & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Bio Card */}
            <div className="relative rounded-2xl bg-[#161B22] border border-[#212836] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center gap-5">
                {/* Stylized Monogram Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-[#0E1116] via-[#161B22] to-[#212836] border-2 border-[#F5A623]/60 flex items-center justify-center shadow-lg shadow-[#F5A623]/10">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-[#F5A623] to-[#2DD4BF]">
                      {PERSONAL_INFO.initials}
                    </span>
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#0E1116] border-2 border-[#161B22] flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2DD4BF] animate-pulse"></span>
                  </div>
                </div>

                {/* Name & Role Title */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6]">AmanX</h3>
                  <p className="text-sm font-mono text-[#F5A623] font-medium pt-0.5">
                    Web Developer & AI Automation Specialist
                  </p>
                  <p className="text-xs font-mono text-[#9CA3AF] pt-1 flex items-center gap-1.5">
                    <span>⚡ Remote Specialist</span>
                    <span>·</span>
                    <span className="text-[#2DD4BF]">Worldwide</span>
                  </p>
                </div>
              </div>

              {/* Bio Paragraphs */}
              <div className="space-y-3.5 text-sm sm:text-base text-[#9CA3AF] leading-relaxed border-t border-[#212836] pt-6">
                <p>
                  I specialize in developing high-performance web applications with modern frontend frameworks and engineering resilient backend architectures that eliminate repetitive business friction.
                </p>
                <p>
                  By pairing modern stacks like <span className="text-[#F3F4F6] font-medium">React</span> and <span className="text-[#F3F4F6] font-medium">Node.js</span> with powerful automation engines like <span className="text-[#F5A623] font-medium">n8n</span> and the <span className="text-[#2DD4BF] font-medium">OpenAI API</span>, I build end-to-end systems where data flows autonomously, forms self-process, and intelligence is baked directly into the user experience.
                </p>
              </div>

              {/* Core Philosophy Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-md bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#9CA3AF]">
                  #FullStackEngineering
                </span>
                <span className="px-3 py-1 rounded-md bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#F5A623]">
                  #AIAutomations
                </span>
                <span className="px-3 py-1 rounded-md bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#2DD4BF]">
                  #n8nWorkflows
                </span>
                <span className="px-3 py-1 rounded-md bg-[#0E1116] border border-[#212836] text-xs font-mono text-[#9CA3AF]">
                  #EventDriven
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Facts Grid & Value Props */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUICK_FACTS.map((fact, index) => (
                <div
                  key={fact.label}
                  id={`quick-fact-${index}`}
                  className="rounded-xl bg-[#161B22] border border-[#212836] p-5 hover:border-[#F5A623]/40 transition-all duration-200 group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#6B7280] uppercase tracking-wider">
                      {fact.label}
                    </span>
                    <div className="p-2 rounded-lg bg-[#0E1116] border border-[#212836] group-hover:border-[#F5A623]/40 transition-colors">
                      {getFactIcon(fact.iconName)}
                    </div>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold text-[#F3F4F6] group-hover:text-white transition-colors">
                      {fact.value}
                    </div>
                    <div className="text-xs font-mono text-[#9CA3AF] mt-1 leading-snug">
                      {fact.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Engineering Standards Card */}
            <div className="rounded-xl bg-gradient-to-r from-[#161B22] to-[#12161F] border border-[#212836] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2DD4BF] font-semibold">
                <Terminal className="w-4 h-4" />
                <span>HOW I WORK & DELIVER</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#F3F4F6]">1. Clean Architecture</div>
                  <p className="text-[11px] text-[#9CA3AF]">Modular, typed TypeScript & accessible responsive components.</p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#F3F4F6]">2. Autonomous Logic</div>
                  <p className="text-[11px] text-[#9CA3AF]">Self-healing workflows, webhook retries & LLM structured parsing.</p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#F3F4F6]">3. Rapid Velocity</div>
                  <p className="text-[11px] text-[#9CA3AF]">Fast, iterative delivery with transparent client communication.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
