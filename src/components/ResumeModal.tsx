import React from 'react';
import { X, Printer, Download, Mail, Globe, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, RESUME_TIMELINE, BUILD_SKILLS, AUTOMATE_SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#0E1116] border border-[#2D3748] shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#161B22] border-b border-[#212836]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#F5A623]"></span>
            <span className="text-xs font-mono font-semibold text-[#F3F4F6]">
              AmanX_Resume_2026.pdf (Document Viewer)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1116] hover:bg-[#212836] text-xs font-mono text-[#F3F4F6] border border-[#2D3748] transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#212836] transition-colors"
              aria-label="Close resume viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Sheet */}
        <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto space-y-8 bg-[#0E1116] text-[#F3F4F6]">
          {/* Header */}
          <div className="border-b border-[#212836] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-[#F3F4F6] tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base font-mono text-[#F5A623] font-semibold mt-1">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-xs text-[#9CA3AF] mt-1 max-w-xl">
                {PERSONAL_INFO.tagline}
              </p>
            </div>
            <div className="space-y-1 text-xs font-mono text-[#9CA3AF]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>github.com/AmanX-dev</span>
              </div>
            </div>
          </div>

          {/* Core Competencies Matrix */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2DD4BF]">
              Core Competencies & Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 rounded-lg bg-[#161B22] border border-[#212836]">
                <div className="font-bold text-[#F5A623] mb-1">Web Development & Full-Stack</div>
                <p className="text-[#9CA3AF]">React, Node.js, TypeScript, JavaScript (ES6+), Express, MongoDB, REST APIs, HTML5/CSS3, Tailwind CSS, Git</p>
              </div>
              <div className="p-3 rounded-lg bg-[#161B22] border border-[#212836]">
                <div className="font-bold text-[#2DD4BF] mb-1">AI Automation & Workflows</div>
                <p className="text-[#9CA3AF]">n8n (Self-hosted/Cloud), OpenAI API (Function Calling, RAG), Webhooks, Python, Zapier, Make, Workflow Architecture</p>
              </div>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-6">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2DD4BF]">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {RESUME_TIMELINE.filter(item => item.type === 'experience').map((item) => (
                <div key={item.id} className="space-y-2 border-l-2 border-[#212836] pl-4 ml-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-base font-bold text-[#F3F4F6]">{item.role}</h3>
                    <span className="text-xs font-mono text-[#F5A623]">{item.period}</span>
                  </div>
                  <div className="text-xs font-mono text-[#9CA3AF]">
                    {item.organization} · {item.location}
                  </div>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-[#D1D5DB] flex items-start gap-2">
                        <span className="text-[#F5A623] mt-1">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2DD4BF]">
              Education & Honors
            </h2>
            {RESUME_TIMELINE.filter(item => item.type === 'education').map((item) => (
              <div key={item.id} className="space-y-1.5 border-l-2 border-[#212836] pl-4 ml-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-[#F3F4F6]">{item.role}</h3>
                  <span className="text-xs font-mono text-[#F5A623]">{item.period}</span>
                </div>
                <div className="text-xs font-mono text-[#9CA3AF]">{item.organization}</div>
                <p className="text-xs text-[#9CA3AF]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="pt-6 border-t border-[#212836] flex items-center justify-between text-xs font-mono text-[#6B7280]">
            <span>Ready for hire: {PERSONAL_INFO.email}</span>
            <button
              type="button"
              onClick={handlePrint}
              className="text-[#F5A623] hover:underline"
            >
              Export formatted PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
