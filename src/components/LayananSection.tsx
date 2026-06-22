import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Droplets, Syringe, ShieldPlus, Stethoscope, Clock, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Droplets,
  Syringe,
  ShieldPlus,
  Stethoscope,
};

export const LayananSection: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger card animations
            siteContent.layanan.treatments.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index]);
              }, index * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="layanan"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-4">
            {siteContent.layanan.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.layanan.heading}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.layanan.subtext}
          </p>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.layanan.treatments.map((treatment, index) => {
            const Icon = iconMap[treatment.icon];
            const isVisible = visibleCards.includes(index);

            return (
              <div
                key={treatment.id}
                className={`bg-surface border border-border rounded-2xl p-6 hover:shadow-xl hover:border-primary transition-all duration-300 cursor-pointer group ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                } ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transition: 'opacity 0.6s ease-out, transform 0.6s ease-out, box-shadow 0.3s, border-color 0.3s',
                }}
              >
                {/* Popular Badge */}
                {treatment.popular && (
                  <div className="mb-4">
                    <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold">
                      Populer
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon size={28} className="text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-semibold text-text mb-3">
                  {treatment.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-3">
                  {treatment.description}
                </p>

                {/* Duration */}
                <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
                  <Clock size={14} />
                  <span>{treatment.duration}</span>
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-primary">
                    {treatment.priceRange}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Lihat Detail →
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href={siteContent.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-white px-8 py-3 rounded-full font-medium hover:bg-primary transition-colors shadow-md hover:shadow-lg"
          >
            Konsultasi Treatment yang Tepat
          </a>
        </div>
      </div>
    </section>
  );
};
