'use client';

import { useState } from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/animations';
import { LEADERSHIP } from '@/lib/constants';
import { Quote, Shield, CheckCircle } from 'lucide-react';

export default function LeadershipSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative section-padding bg-[#0a1628]">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-600/3 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">Leadership</p>
          <h2 className="heading-lg text-white mb-6">
            Guiding Force of
            <span className="gradient-text"> NPBA</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left - Profile Card */}
          <AnimatedSection direction="left" className="lg:col-span-1">
            <div className="glass rounded-2xl overflow-hidden sticky top-24">
              {/* Profile Image Area */}
              <div className="aspect-square bg-gradient-to-br from-[#132040] to-[#0d1a30] relative overflow-hidden">
                {!imgFailed ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/leader.png"
                    alt={LEADERSHIP.name}
                    className="w-full h-full object-cover relative z-10"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-2 border-blue-500/30 flex items-center justify-center mx-auto mb-4">
                          <Shield className="w-12 h-12 text-blue-400" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a1628] to-transparent h-24" />
                  </>
                )}
              </div>

              <div className="p-6 text-center -mt-6 relative z-10">
                <h3 className="text-white text-2xl font-bold">{LEADERSHIP.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{LEADERSHIP.title}</p>
              </div>

              {/* Quote Banner */}
              <div className="mx-4 mb-6 p-5 rounded-xl bg-gradient-to-r from-red-600/10 to-amber-600/10 border border-red-500/20 relative">
                <Quote className="w-5 h-5 text-red-500 absolute top-3 left-3 opacity-50" />
                <p className="text-white font-semibold text-center italic pl-4">
                  &ldquo;{LEADERSHIP.quote}&rdquo;
                </p>
              </div>

              <div className="px-6 pb-6">
                <p className="text-gray-400 text-sm leading-relaxed">
                  {LEADERSHIP.summary}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Achievements Timeline */}
          <div className="lg:col-span-2">
            <AnimatedSection className="mb-8">
              <h3 className="text-white text-xl font-bold mb-2">Achievements & Associations</h3>
              <p className="text-gray-400 text-sm">A legacy of leadership across sports and community organizations</p>
            </AnimatedSection>

            <StaggerContainer className="space-y-4" staggerDelay={0.08}>
              {LEADERSHIP.achievements.map((achievement, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 group">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/20 flex items-center justify-center group-hover:from-red-600/30 group-hover:border-red-500/40 transition-all">
                        <CheckCircle className="w-4 h-4 text-red-400" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-200 font-medium leading-relaxed">{achievement}</p>
                    </div>
                    <div className="flex-shrink-0 text-gray-600 text-sm font-mono">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
