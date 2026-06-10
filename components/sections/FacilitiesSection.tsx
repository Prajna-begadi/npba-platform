'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/animations';
import { FACILITIES } from '@/lib/constants';
import { Dumbbell, Zap, HeartPulse, Monitor, Award, Volleyball } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  court: Volleyball,
  fitness: Dumbbell,
  agility: Zap,
  rehab: HeartPulse,
  coaching: Monitor,
  equipment: Award,
};

const gradientColors = [
  'from-red-500 to-red-700',
  'from-blue-500 to-blue-700',
  'from-amber-500 to-amber-700',
  'from-emerald-500 to-emerald-700',
  'from-purple-500 to-purple-700',
  'from-cyan-500 to-cyan-700',
];

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="relative section-padding bg-[#0a1628]">
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-600/3 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="flex flex-col items-center justify-center text-center mb-20 w-full">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-6 text-center w-full">Our Facilities</p>
          <h2 className="heading-lg text-white mb-8 text-center w-full">
            World-Class
            <span className="gradient-text"> Training Infrastructure</span>
          </h2>
          <p className="text-gray-300 text-lg text-center max-w-2xl mx-auto w-full">
            Train with the best equipment and facilities designed to push your limits and elevate your game.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-10" />
        </AnimatedSection>

        {/* Facilities Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {FACILITIES.map((facility, i) => {
            const Icon = iconMap[facility.icon] || Award;
            return (
              <StaggerItem key={facility.title}>
                <div className="glass rounded-2xl p-8 card-hover card-glow group h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradientColors[i]} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-red-400 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
