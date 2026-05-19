'use client';

import { AnimatedSection, StaggerContainer, StaggerItem, ScaleOnHover } from '@/components/ui/animations';
import { PROGRAMS } from '@/lib/constants';
import { ArrowRight, Clock, Target, Trophy, Sparkles, Smile, Users, Briefcase, Calendar } from 'lucide-react';

const levelColors = {
  beginner: 'from-emerald-500/20 to-emerald-500/10 text-emerald-400 border-emerald-500/20',
  intermediate: 'from-blue-500/20 to-blue-500/10 text-blue-400 border-blue-500/20',
  advanced: 'from-red-500/20 to-red-500/10 text-red-400 border-red-500/20',
};

const levelLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const programIcons: Record<string, React.ComponentType<any>> = {
  'Beginner Coaching': Target,
  'Intermediate Training': Sparkles,
  'Advanced Tournament Prep': Trophy,
  'Kids Coaching': Smile,
  'Adult Batches': Users,
  'Corporate Weekend Batches': Briefcase,
  'Summer Camps': Calendar,
};

export default function ProgramsSection() {
  const handleInquire = (title: string) => {
    if (typeof window !== 'undefined') {
      // Dispatch custom event to pre-populate contact form message input
      window.dispatchEvent(new CustomEvent('inquire_program', { detail: { programTitle: title } }));
      
      // Smooth scroll to the contact form section
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="programs" className="relative section-padding bg-gradient-to-b from-[#0d1a30] to-[#0a1628]">
      <div className="absolute left-1/2 top-0 w-1/2 h-1/3 bg-red-600/3 blur-[120px] rounded-full -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">Training Programs</p>
          <h2 className="heading-lg text-white mb-6">
            Programs Designed for
            <span className="gradient-text"> Every Level</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            From beginners taking their first swing to competitive players preparing for national tournaments — we have a program for you.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Programs Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
          {PROGRAMS.map((program) => {
            const IconComponent = programIcons[program.title] || Target;
            return (
              <StaggerItem key={program.title}>
                <ScaleOnHover>
                  <div className="h-full glass rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 flex flex-col justify-between p-6 bg-white/[0.02]">
                    {/* Header */}
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-600/20 transition-all duration-300">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${levelColors[program.level]}`}>
                          {levelLabels[program.level]}
                        </span>
                      </div>

                      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-400 transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {program.description}
                      </p>
                    </div>

                    {/* Bottom Info & Action */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{program.schedule}</span>
                      </div>

                      <button
                        onClick={() => handleInquire(program.title)}
                        className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </ScaleOnHover>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
