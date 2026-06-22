import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const KontakSection: React.FC = () => {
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
      id="kontak"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-4">
            Hubungi Kami
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            Kunjungi Klinik Kami
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            Kami siap membantu Anda mencapai kulit impian. Hubungi kami atau kunjungi langsung klinik kami.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Map */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px] bg-surface">
              <iframe
                src={siteContent.contact.maps}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Klinik Kecantikan Ayu"
              />
            </div>
          </div>

          {/* Right Column - Contact Info */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">Alamat Klinik</h4>
                <p className="text-text-muted leading-relaxed">
                  {siteContent.contact.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">Telepon & WhatsApp</h4>
                <a
                  href={`tel:${siteContent.contact.phone}`}
                  className="text-text-muted hover:text-primary transition-colors block mb-1"
                >
                  {siteContent.contact.phone}
                </a>
                <a
                  href={siteContent.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-accent hover:text-accent/80 transition-colors font-medium"
                >
                  Chat via WhatsApp →
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">Email</h4>
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  {siteContent.contact.email}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">Jam Operasional</h4>
                <div className="space-y-1 text-text-muted">
                  <p>{siteContent.contact.hours.weekday}</p>
                  <p>{siteContent.contact.hours.weekend}</p>
                  <p className="text-secondary font-medium">{siteContent.contact.hours.closed}</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-6 border-t border-border">
              <h4 className="font-semibold text-text mb-4">Ikuti Kami</h4>
              <div className="flex gap-4">
                <a
                  href={siteContent.contact.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} className="text-primary" />
                </a>
                <a
                  href={siteContent.contact.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={20} className="text-primary" />
                </a>
                <a
                  href={siteContent.contact.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors text-primary font-bold text-lg"
                  aria-label="TikTok"
                >
                  ⓣ
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href={siteContent.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full sm:w-auto text-center bg-accent text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Booking Konsultasi Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
