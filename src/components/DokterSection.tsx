import React, { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const DokterSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
      id="dokter"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-4">
            {siteContent.dokter.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.dokter.heading}
          </h2>
        </div>

        {/* Doctor Card */}
        <div
          className={`bg-surface border border-border rounded-2xl overflow-hidden shadow-lg transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
            {/* Doctor Photo */}
            <div className="lg:col-span-2">
              <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full bg-gradient-to-br from-primary/10 to-accent/10">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"
                  alt={siteContent.dokter.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>

            {/* Doctor Info */}
            <div className="lg:col-span-3 p-8 md:p-12 space-y-8">
              {/* Name & Title */}
              <div>
                <h3 className="font-serif text-3xl md:text-4xl font-semibold text-text mb-2">
                  {siteContent.dokter.name}
                </h3>
                <p className="text-lg text-primary font-medium mb-4">
                  {siteContent.dokter.title}
                </p>
                <p className="text-text-muted leading-relaxed">
                  {siteContent.dokter.bio}
                </p>
              </div>

              {/* Credentials */}
              <div>
                <h4 className="font-serif text-xl font-semibold text-text mb-4 flex items-center gap-2">
                  <Award size={24} className="text-primary" />
                  Kualifikasi & Sertifikasi
                </h4>
                <ul className="space-y-3">
                  {siteContent.dokter.credentials.map((credential, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-text-muted"
                    >
                      <CheckCircle2 size={20} className="text-success flex-shrink-0 mt-0.5" />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                {siteContent.dokter.achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="font-serif text-3xl md:text-4xl font-semibold text-accent mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-sm text-text-muted">
                      {achievement.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 pt-6">
                {siteContent.dokter.trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary"
                  >
                    {badge}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a
                  href={siteContent.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-accent text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Konsultasi dengan dr. Sari
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
