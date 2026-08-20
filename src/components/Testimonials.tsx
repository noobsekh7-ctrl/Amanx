import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, CheckCircle, Sparkles, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#2DD4BF]">
            <span className="w-2 h-0.5 bg-[#2DD4BF]"></span>
            <span>05 // CLIENT & COLLABORATOR FEEDBACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F3F4F6] tracking-tight">
            Client <span className="text-[#2DD4BF]">Testimonials</span>
          </h2>
          <p className="text-base text-[#9CA3AF] max-w-2xl">
            Direct feedback from founders, product leads, and operations teams who trusted AmanX to build their core web platforms and automation engines.
          </p>
        </div>

        {/* Testimonials Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-2xl bg-[#161B22] border border-[#212836] hover:border-[#2DD4BF]/40 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden group transition-all duration-300"
            >
              {/* Subtle quote icon background */}
              <div className="absolute top-4 right-4 text-[#212836] group-hover:text-[#2DD4BF]/10 transition-colors pointer-events-none">
                <Quote className="w-12 h-12" />
              </div>

              <div className="space-y-4">
                {/* Rating & Highlight Pill */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-[#F5A623]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <div className="text-sm font-bold text-[#F3F4F6] font-mono">
                    "{item.highlight}"
                  </div>
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed relative z-10 italic">
                  "{item.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#212836]">
                <div className="w-10 h-10 rounded-full bg-[#0E1116] border border-[#212836] flex items-center justify-center font-mono font-bold text-xs text-[#2DD4BF] flex-shrink-0">
                  {item.avatarText}
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-bold text-[#F3F4F6] truncate flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-[#2DD4BF] flex-shrink-0" />
                  </div>
                  <div className="text-xs font-mono text-[#9CA3AF] truncate">
                    {item.role} · <span className="text-[#F5A623]">{item.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Stat Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0A0D12] border border-[#1B212D] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 flex items-center justify-center text-[#2DD4BF]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F3F4F6]">100% Client Satisfaction & On-Time Delivery</div>
              <div className="text-xs font-mono text-[#9CA3AF]">Every project backed by post-launch support & documentation.</div>
            </div>
          </div>

          <a
            href="#contact"
            className="text-xs font-mono font-semibold text-[#F5A623] hover:text-white px-4 py-2 rounded-lg bg-[#161B22] border border-[#212836] hover:border-[#F5A623] transition-colors"
          >
            Start a Collaboration ❯
          </a>
        </div>
      </div>
    </section>
  );
};
