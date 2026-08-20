import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E1116]/90 backdrop-blur-md border-b border-[#212836] py-3.5 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="group flex items-center gap-2 text-decoration-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded-lg p-1"
          id="nav-logo"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#161B22] to-[#212836] border border-[#2D3748] group-hover:border-[#F5A623]/50 transition-colors">
            <span className="text-[#F5A623] font-mono font-bold text-sm">AX</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2DD4BF] animate-ping opacity-75"></span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2DD4BF]"></span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-lg text-[#F3F4F6] group-hover:text-white transition-colors">
              AMAN<span className="text-[#F5A623]">X</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                id={`nav-link-${link.name.toLowerCase()}`}
                className={`relative px-3.5 py-2 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                  isActive
                    ? 'text-[#F5A623] bg-[#F5A623]/10 font-semibold'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#161B22]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#F5A623] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button & Status */}
        <div className="hidden md:flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#161B22] border border-[#212836] text-xs font-mono text-[#9CA3AF]">
            <span className="w-2 h-2 rounded-full bg-[#2DD4BF] inline-block animate-pulse"></span>
            <span>Available for Work</span>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            id="nav-cta-talk"
            className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0E1116] bg-gradient-to-r from-[#F5A623] to-[#FBBF24] hover:from-[#d98d13] hover:to-[#F5A623] rounded-lg transition-all duration-200 shadow-md shadow-[#F5A623]/15 hover:shadow-lg hover:shadow-[#F5A623]/25 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
          >
            <span>Let's talk</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="px-3 py-1.5 text-xs font-semibold text-[#0E1116] bg-[#F5A623] rounded-md"
          >
            Talk
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#161B22] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0E1116]/98 border-b border-[#212836] backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-2xl"
          >
            <div className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#2DD4BF] bg-[#2DD4BF]/10 rounded-md border border-[#2DD4BF]/20 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] inline-block animate-pulse"></span>
              <span>Available for freelance & full-time roles</span>
            </div>

            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5A623] bg-[#F5A623]/10 font-semibold'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6] hover:bg-[#161B22]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="pt-3 border-t border-[#212836]">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0E1116] bg-[#F5A623] hover:bg-[#d98d13] rounded-lg transition-colors"
              >
                <span>Let's talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
