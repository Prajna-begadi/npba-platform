'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SITE_CONFIG, LOCATIONS } from '@/lib/constants';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

const ShuttlecockIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 70 L30 20 C30 15, 40 18, 50 25 C60 18, 70 15, 70 20 Z" stroke="url(#shuttle-gold-grad)" strokeWidth="1.5" opacity="0.6" />
    <path d="M50 70 L38 35 C38 32, 45 35, 50 37 C55 35, 62 32, 62 35 Z" stroke="url(#shuttle-gold-grad)" strokeWidth="1" opacity="0.4" />
    <circle cx="50" cy="73" r="6" fill="#dc2626" opacity="0.7" />
    <defs>
      <linearGradient id="shuttle-gold-grad" x1="0" y1="0" x2="100" y2="100">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-red-600/5 blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full bg-amber-500/5 blur-[80px] animate-float" style={{ animationDelay: '4s' }} />

      {/* Decorative shuttlecock elements */}
      <motion.div
        className="absolute top-24 right-16 w-24 h-24 opacity-20"
        animate={{ y: [-15, 15, -15], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ShuttlecockIcon className="w-full h-full" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-12 w-16 h-16 opacity-15"
        animate={{ y: [15, -15, 15], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <ShuttlecockIcon className="w-full h-full" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-gray-300 font-medium">Bengaluru&apos;s Premier Badminton Academy</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="heading-xl text-white mb-6"
        >
          <span className="block">Nischitha Pro</span>
          <span className="block gradient-text">Badminton Academy</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-xl md:text-2xl font-semibold text-gray-200 mb-4"
        >
          {SITE_CONFIG.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-body max-w-2xl mx-auto mb-10"
        >
          {SITE_CONFIG.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="btn-primary text-base px-8 py-4"
          >
            Join Academy
            <ArrowRight className="w-5 h-5" />
          </a>
          <Link
            href="/login"
            className="btn-secondary text-base px-8 py-4"
          >
            <Play className="w-5 h-5" />
            Student Login
          </Link>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '28+', label: 'Years Experience' },
            { value: '500+', label: 'Students Trained' },
            { value: LOCATIONS.length.toString(), label: 'City Locations' },
            { value: '50+', label: 'Tournament Wins' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.3 + i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1628] to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-white/40" />
        </div>
      </motion.div>
    </section>
  );
}
