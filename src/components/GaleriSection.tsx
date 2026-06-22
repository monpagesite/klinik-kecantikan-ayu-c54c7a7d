import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const GaleriSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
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

  const filteredItems = siteContent.galeri.items.filter((item) => {
    if (activeFilter === 'Semua') return true;
    return item.category === activeFilter;
  });

  const openLightbox = (id: number) => {
    setSelectedImage(id);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const selectedItem = siteContent.galeri.items.find((item) => item.id === selectedImage);

  return (
    <section
      id="galeri"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-4">
            {siteContent.galeri.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.galeri.heading}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.galeri.subtext}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {siteContent.galeri.filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-white text-text-muted border border-border hover:border-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item.id)}
              className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="relative aspect-[4/5] bg-surface">
                {/* Before/After Split */}
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 overflow-hidden">
                    <img
                      src={item.beforeImage}
                      alt={`Before ${item.treatment}`}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium">
                      Sebelum
                    </div>
                  </div>
                  <div className="w-1/2 overflow-hidden">
                    <img
                      src={item.afterImage}
                      alt={`After ${item.treatment}`}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium">
                      Sesudah
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white shadow-lg" />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h4 className="font-serif text-white text-xl font-semibold mb-2">
                    {item.treatment}
                  </h4>
                  <p className="text-white/90 text-sm">{item.sessions}</p>
                  <div className="mt-3 inline-flex text-white text-sm font-medium">
                    Lihat Detail →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors p-2"
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>

          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Before Image */}
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={selectedItem.beforeImage}
                    alt={`Before ${selectedItem.treatment}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium">
                    Sebelum
                  </div>
                </div>
              </div>

              {/* After Image */}
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={selectedItem.afterImage}
                    alt={`After ${selectedItem.treatment}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium">
                    Sesudah
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="mt-6 text-center text-white">
              <h3 className="font-serif text-2xl font-semibold mb-2">
                {selectedItem.treatment}
              </h3>
              <p className="text-white/80">{selectedItem.sessions}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
