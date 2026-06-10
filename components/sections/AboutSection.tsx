'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/animations';
import { Award, Users, MapPin, Calendar } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const stats = [
  { icon: Award, value: '15+', label: 'Years of Excellence', color: 'from-red-500 to-red-700' },
  { icon: Users, value: '500+', label: 'Champions Trained', color: 'from-amber-500 to-orange-600' },
  { icon: MapPin, value: '3', label: 'Training Centers', color: 'from-blue-500 to-blue-700' },
  { icon: Calendar, value: '5+', label: 'Programs Offered', color: 'from-emerald-500 to-emerald-700' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative section-padding bg-[#0a1628]">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-600/3 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">About The Academy</p>
          <h2 className="heading-lg text-white mb-6">
            Bengaluru&apos;s Premier
            <span className="gradient-text"> Badminton Academy</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full" />
        </AnimatedSection>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left - Content */}
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                <span className="text-white font-semibold">Nischitha Pro Badminton Academy (NPBA)</span>, run by former international player and Ekalavya Awardee <span className="text-red-400 font-semibold">G.M. Nischitha</span>, is a premier coaching center in Bengaluru.
              </p>
              <p className="text-gray-400 leading-relaxed">
                The academy offers structured professional training, summer camps, and elite coaching for kids, adults, and competitive state-level players across multiple locations in the city.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {['Professional Training', 'Summer Camps', 'Elite Coaching', 'All Age Groups'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Visual */}
          <AnimatedSection direction="right" className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-navy-light to-navy-dark border border-white/10 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-blue-600/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="flex justify-center mb-6">
                      <Logo size={80} />
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">NPBA</h3>
                    <p className="text-gray-400 text-xs">Est. 2019 • Bengaluru</p>
                  </div>
                </div>
                {/* Decorative border effect */}
                <div className="absolute inset-0 border-2 border-white/5 rounded-2xl" />
              </div>
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-4 shadow-xl shadow-red-600/20 hidden md:block">
                <p className="text-white font-bold text-xl">100%</p>
                <p className="text-red-100 text-[10px]">Student Focus</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="glass rounded-2xl p-6 text-center card-hover group">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
