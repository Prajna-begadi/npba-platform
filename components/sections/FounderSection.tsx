'use client';

import { useState } from 'react';
import { AnimatedSection } from '@/components/ui/animations';
import { FOUNDER } from '@/lib/constants';
import { Award, Target, Trophy } from 'lucide-react';

const achievementIcons = [Trophy, Award];

export default function FounderSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative section-padding bg-[#0d1a30]">
      {/* Background decorations */}
      <div className="absolute left-0 top-1/4 w-1/3 h-1/2 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <AnimatedSection direction="left" className="relative group flex justify-center lg:justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl translate-x-4 translate-y-4 opacity-50 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#0a1628] border border-white/10 z-10 shadow-2xl">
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
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600/20 to-red-700/20 border-2 border-red-500/30 flex items-center justify-center mx-auto mb-4">
                          <Trophy className="w-10 h-10 text-red-400" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent opacity-80" />
                  </>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Content */}
          <AnimatedSection direction="right">
            <div className="space-y-6">
              <div>
                <h2 className="text-red-500 font-bold uppercase tracking-widest text-sm mb-2">Meet The Founder</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{FOUNDER.name}</h3>
                <p className="text-amber-500 font-medium text-lg">{FOUNDER.title}</p>
              </div>

              <p className="text-gray-400 leading-relaxed text-lg">
                {FOUNDER.bio}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {FOUNDER.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                    <Award className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300 text-sm font-medium leading-snug">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
