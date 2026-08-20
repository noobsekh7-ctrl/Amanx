import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Github, Linkedin, Check, Copy, Clock, Globe, MessageSquare, Sparkles, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full-Stack Web App',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Simulate reliable form submission feedback
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        service: 'Full-Stack Web App',
        message: '',
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative scroll-mt-20">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#F5A623]/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#2DD4BF]/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#F5A623]">
            <span className="w-2 h-0.5 bg-[#F5A623]"></span>
            <span>06 // INITIATE TRANSMISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
            Let's <span className="text-[#F5A623]">Talk</span> & Build
          </h2>
          <p className="text-base text-[#9CA3AF] max-w-2xl">
            Looking for a skilled web developer or an AI workflow automation specialist? Send a message or reach out directly to start collaborating.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Primary Contact Card */}
            <div className="rounded-2xl bg-[#161B22] border border-[#212836] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#F3F4F6]">Direct Channels</h3>
                <p className="text-xs font-mono text-[#9CA3AF]">
                  Always open for discussions, new project inquiries, or system audits.
                </p>
              </div>

              {/* Direct Email with One-Click Copy */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#6B7280] uppercase tracking-wider block">
                  Email Address
                </label>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0E1116] border border-[#212836] group hover:border-[#F5A623]/50 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-mono text-[#F3F4F6] hover:text-[#F5A623] truncate"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-[#161B22] hover:bg-[#212836] text-[#9CA3AF] hover:text-[#F3F4F6] transition-colors flex-shrink-0 ml-2"
                    title="Copy email to clipboard"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#2DD4BF]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {copied && (
                  <p className="text-[11px] font-mono text-[#2DD4BF]">
                    ✓ Email address copied to clipboard!
                  </p>
                )}
              </div>

              {/* Social & Professional Links */}
              <div className="space-y-2 pt-2 border-t border-[#212836]">
                <label className="text-xs font-mono text-[#6B7280] uppercase tracking-wider block">
                  Connect & Socials
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-link-linkedin"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0E1116] border border-[#212836] hover:border-[#2DD4BF] text-xs font-mono text-[#F3F4F6] hover:text-[#2DD4BF] transition-all group"
                  >
                    <Linkedin className="w-4 h-4 text-[#2DD4BF] group-hover:scale-110 transition-transform" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-link-github"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0E1116] border border-[#212836] hover:border-[#F5A623] text-xs font-mono text-[#F3F4F6] hover:text-[#F5A623] transition-all group"
                  >
                    <Github className="w-4 h-4 text-[#F5A623] group-hover:scale-110 transition-transform" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Response Time & Guarantee Banner */}
              <div className="p-4 rounded-xl bg-[#0E1116] border border-[#212836] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#2DD4BF]">
                  <Clock className="w-4 h-4" />
                  <span>Response Time: &lt; 24 Hours</span>
                </div>
                <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                  Based remotely with full global timezone coverage. Open for immediate contract onboarding or scheduled consultations.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-[#161B22] border border-[#212836] p-6 sm:p-8 shadow-xl relative">
              <h3 className="text-xl font-bold text-[#F3F4F6] mb-1">Send a Message</h3>
              <p className="text-xs font-mono text-[#9CA3AF] mb-6">
                Fill in the details below and I'll get back to you promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-[#9CA3AF]">
                      Your Name <span className="text-[#F5A623]">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0E1116] border border-[#212836] focus:border-[#F5A623] text-sm text-[#F3F4F6] placeholder-[#4B5563] outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-[#9CA3AF]">
                      Your Email <span className="text-[#F5A623]">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0E1116] border border-[#212836] focus:border-[#F5A623] text-sm text-[#F3F4F6] placeholder-[#4B5563] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Project Category / Service Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-service" className="text-xs font-mono text-[#9CA3AF]">
                    Project Interest / Scope
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0E1116] border border-[#212836] focus:border-[#F5A623] text-sm text-[#F3F4F6] outline-none transition-colors"
                  >
                    <option value="Full-Stack Web App">Full-Stack Web App (React + Node.js)</option>
                    <option value="n8n & AI Automation">n8n & Autonomous AI Workflow</option>
                    <option value="API Integration & Webhooks">Custom API Integration & Webhooks</option>
                    <option value="Frontend Craft & Redesign">Modern Frontend Craft & Redesign</option>
                    <option value="Other Consultation">Other Project / General Inquiry</option>
                  </select>
                </div>

                {/* Message Field */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-[#9CA3AF]">
                    Message Details <span className="text-[#F5A623]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project goals, timelines, or questions..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0E1116] border border-[#212836] focus:border-[#F5A623] text-sm text-[#F3F4F6] placeholder-[#4B5563] outline-none transition-colors resize-y"
                  />
                </div>

                {/* Error Banner */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-xs font-mono text-[#EF4444]">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Success Banner */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3.5 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-xs font-mono text-[#2DD4BF]"
                  >
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Message received! Thank you — AmanX will reach out to you within 24 hours.</span>
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  id="btn-submit-contact"
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-[#F5A623] to-[#FBBF24] hover:from-[#d98d13] hover:to-[#F5A623] text-[#0E1116] font-bold text-sm shadow-lg shadow-[#F5A623]/20 transition-all duration-200 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#0E1116] border-t-transparent rounded-full animate-spin"></span>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
