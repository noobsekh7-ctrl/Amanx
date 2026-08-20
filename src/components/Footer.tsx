import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0D12] border-t border-[#1B212D] py-12 text-[#9CA3AF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1B212D]">
          {/* Logo & Role */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#161B22] border border-[#2D3748] text-[#F5A623] font-mono font-bold text-xs">
                AX
              </div>
              <span className="font-extrabold text-lg tracking-wider text-[#F3F4F6]">
                AMAN<span className="text-[#F5A623]">X</span>
              </span>
            </div>
            <span className="hidden sm:inline text-[#4B5563]">|</span>
            <span className="text-xs font-mono text-[#9CA3AF]">
              Web Developer & AI Automation Specialist
            </span>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-lg bg-[#161B22] hover:bg-[#212836] text-[#9CA3AF] hover:text-[#F5A623] border border-[#212836] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-lg bg-[#161B22] hover:bg-[#212836] text-[#9CA3AF] hover:text-[#2DD4BF] border border-[#212836] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email AmanX"
              className="p-2.5 rounded-lg bg-[#161B22] hover:bg-[#212836] text-[#9CA3AF] hover:text-[#F3F4F6] border border-[#212836] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              id="footer-back-to-top"
              aria-label="Scroll back to top"
              className="p-2.5 rounded-lg bg-[#161B22] hover:bg-[#F5A623] text-[#9CA3AF] hover:text-[#0E1116] border border-[#212836] hover:border-[#F5A623] transition-all ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Attribution & Tagline */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-[#6B7280]">
          <div>
            © 2026 AmanX. All rights reserved.
          </div>

          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
            <span>Built with</span>
            <span className="text-[#61DAFB] font-medium">React</span>
            <span>·</span>
            <span className="text-[#22C55E] font-medium">Node.js</span>
            <span>·</span>
            <span className="text-[#EA580C] font-medium">n8n</span>
          </div>

          <div className="text-center sm:text-right">
            <span>Direct: </span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#F5A623] hover:underline">
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
