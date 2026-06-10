'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Menu, X, ChevronRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
          }
        }
      }
      if (current) setActiveSection(current);
      // If at the very top, default to home (assuming home is the first section)
      if (window.scrollY < 100) setActiveSection('home');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0a1628]/90 backdrop-blur-xl shadow-2xl shadow-black/20 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Logo size={44} className="group-hover:scale-105 transition-transform duration-300" />
              <div className="hidden sm:block">
                <p className="text-white font-bold text-base md:text-lg tracking-tight leading-none">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="text-gray-400 text-[10px] md:text-xs tracking-widest uppercase">
                  Pro Badminton
                </p>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative px-2 py-2 text-sm font-medium transition-colors duration-300 group ${
                      isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 rounded-full ${
                      isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`} />
                  </a>
                );
              })}
            </div>

            {/* Login Button & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center justify-center text-center gap-3 px-10 py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-base font-bold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5"
              >
                <div className="w-5" /> {/* Invisible spacer to balance the icon on the right */}
                Login
                <ChevronRight className="w-5 h-5" />
              </Link>

              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-[#0a1628] z-50 flex flex-col border-l border-white/10"
            >
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                <Logo size={40} />
                  <div>
                    <p className="text-white font-bold text-lg">{SITE_CONFIG.shortName}</p>
                    <p className="text-gray-400 text-xs tracking-widest uppercase">Pro Badminton</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="flex-1 overflow-y-auto py-6 px-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    className="flex items-center justify-between py-4 px-4 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 text-lg font-medium"
                  >
                    {link.label}
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  </motion.a>
                ))}
              </nav>

              {/* Mobile Login Button */}
              <div className="p-6 border-t border-white/10">
                <Link
                  href="/login"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-red-600/30 transition-all duration-300"
                >
                  Login to Dashboard
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
