'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/animations';
import { LOCATIONS } from '@/lib/constants';
import { MapPin, Clock, CheckCircle, ExternalLink, Navigation } from 'lucide-react';

export default function LocationsSection() {
  return (
    <section id="locations" className="relative section-padding bg-gradient-to-b from-[#0a1628] to-[#0d1a30]">
      <div className="absolute right-0 top-1/3 w-1/3 h-1/2 bg-amber-600/3 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection className="flex flex-col items-center justify-center text-center mb-20 w-full">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-6 text-center w-full">Our Locations</p>
          <h2 className="heading-lg text-white mb-8 text-center w-full">
            Train at Premium
            <span className="gradient-text"> Venues</span>
          </h2>
          <p className="text-gray-300 text-lg text-center max-w-2xl mx-auto w-full">
            Conveniently located across Bengaluru with professional-grade facilities at every center.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-10" />
        </AnimatedSection>

        {/* Locations Grid */}
        <div className="w-full flex flex-col items-center justify-center">
          <StaggerContainer className="flex flex-wrap justify-center gap-8 w-full max-w-5xl" staggerDelay={0.15}>
          {LOCATIONS.map((location) => (
            <StaggerItem key={location.name} className="w-full md:w-[calc(50%-1rem)]">
              <div className="glass rounded-2xl overflow-hidden card-hover group h-full">
                {/* Map Placeholder */}
                <a 
                  href={location.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block h-48 bg-gradient-to-br from-[#132040] to-[#0d1a30] relative overflow-hidden group/map"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Navigation className="w-10 h-10 text-red-500 mx-auto mb-2 group-hover/map:scale-110 transition-transform" />
                      <p className="text-gray-400 text-sm">Interactive Map</p>
                    </div>
                  </div>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(220,38,38,0.3) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />
                </a>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{location.name}</h3>
                      <p className="text-gray-400 text-sm">{location.address}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {location.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span className="text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action */}
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Get Directions
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
