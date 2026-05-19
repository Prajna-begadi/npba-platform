'use client';

import { useState } from 'react';
import { AnimatedSection } from '@/components/ui/animations';
import { FOUNDER } from '@/lib/constants';
import { Award, Star, Users, Trophy, BookOpen } from 'lucide-react';

const achievementIcons = [Trophy, Award, BookOpen, Users, Star];

export default function FounderSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative section-padding bg-gradient-to-b from-[#0a1628] to-[#0d1a30]">
      {/* Accent */}
      <div className="absolute left-0 top-1/2 w-1/3 h-1/2 bg-red-600/3 blur-[120px] rounded-full -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">Meet The Founder</p>
          <h2 className="heading-lg text-white mb-6">
            The Vision Behind
            <span className="gradient-text"> NPBA</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left - Image */}
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="relative max-w-sm mx-auto">
              {/* Image placeholder or real photo */}
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative bg-gradient-to-br from-[#132040] to-[#0a1628] border border-white/10 shadow-2xl">
                {!imgFailed ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/founder.png"
                    alt={FOUNDER.name}
                    className="w-full h-full object-cover relative z-10"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a1628]/80" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-600/20 to-red-700/20 border-2 border-red-500/30 flex items-center justify-center mx-auto mb-4">
                          <span className="text-5xl">🏸</span>
                        </div>
                        <p className="text-white font-bold text-lg">{FOUNDER.name}</p>
                        <p className="text-red-400 text-sm">{FOUNDER.title}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-2xl border-2 border-red-600/20 -z-10" />
              {/* Award badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-3 shadow-xl shadow-amber-500/20">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Content */}
          <AnimatedSection direction="right" className="lg:col-span-3">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{FOUNDER.name}</h3>
              <p className="text-red-400 font-semibold text-lg mb-6">{FOUNDER.title}</p>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                {FOUNDER.bio}
              </p>

              {/* Achievements */}
              <div className="space-y-4">
                <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Key Achievements</h4>
                {FOUNDER.achievements.map((achievement, i) => {
                  const Icon = achievementIcons[i % achievementIcons.length];
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-red-600/30 group-hover:to-red-700/30 transition-all">
                        <Icon className="w-5 h-5 text-red-400" />
                      </div>
                      <p className="text-gray-300 font-medium">{achievement}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
