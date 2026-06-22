import React, { useEffect, useRef } from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimoniSection: React.FC = () => {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroll1 = scrollRef1.current;
    const scroll2 = scrollRef2.current;

    if (!scroll1 || !scroll2) return;

    // Create duplicate content for infinite scroll
    const content1 = scroll1.innerHTML;
    const content2 = scroll2.innerHTML;
    scroll1.innerHTML = content1 + content1;
    scroll2.innerHTML = content2 + content2;

    let animationId1: number;
    let animationId2: number;
    let scrollPosition1 = 0;
    let scrollPosition2 = 0;

    const animate1 = () => {
      scrollPosition1 += 0.5;
      if (scrollPosition1 >= scroll1.scrollWidth / 2) {
        scrollPosition1 = 0;
      }
      scroll1.scrollLeft = scrollPosition1;
      animationId1 = requestAnimationFrame(animate1);
    };

    const animate2 = () => {
      scrollPosition2 -= 0.5;
      if (scrollPosition2 <= -scroll2.scrollWidth / 2) {
        scrollPosition2 = 0;
      }
      scroll2.scrollLeft = Math.abs(scrollPosition2);
      animationId2 = requestAnimationFrame(animate2);
    };

    animationId1 = requestAnimationFrame(animate1);
    animationId2 = requestAnimationFrame(animate2);

    return () => {
      cancelAnimationFrame(animationId1);
      cancelAnimationFrame(animationId2);
    };
  }, []);

  const firstRow = siteContent.testimoni.reviews.slice(0, 3);
  const secondRow = siteContent.testimoni.reviews.slice(3, 6);

  return (
    <section id="testimoni" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-4">
            {siteContent.testimoni.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.testimoni.heading}
          </h2>
        </div>
      </div>

      {/* Scrolling Rows */}
      <div className="space-y-6">
        {/* First Row - Scroll Right */}
        <div
          ref={scrollRef1}
          className="flex gap-6 overflow-x-hidden"
          style={{ scrollBehavior: 'auto' }}
        >
          {firstRow.map((review) => (
            <div
              key={review.id}
              className="flex-shrink-0 w-[400px] bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-text mb-1">
                    {review.name}
                    {review.verified && (
                      <CheckCircle
                        size={16}
                        className="inline ml-1 text-success"
                        fill="currentColor"
                      />
                    )}
                  </h4>
                  <p className="text-sm text-text-muted">
                    {review.age} tahun • {review.treatment}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-accent"
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-text-muted leading-relaxed mb-4">
                "{review.text}"
              </p>

              {/* Date */}
              <p className="text-xs text-text-muted">{review.date}</p>
            </div>
          ))}
        </div>

        {/* Second Row - Scroll Left */}
        <div
          ref={scrollRef2}
          className="flex gap-6 overflow-x-hidden"
          style={{ scrollBehavior: 'auto' }}
        >
          {secondRow.map((review) => (
            <div
              key={review.id}
              className="flex-shrink-0 w-[400px] bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-text mb-1">
                    {review.name}
                    {review.verified && (
                      <CheckCircle
                        size={16}
                        className="inline ml-1 text-success"
                        fill="currentColor"
                      />
                    )}
                  </h4>
                  <p className="text-sm text-text-muted">
                    {review.age} tahun • {review.treatment}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-accent"
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-text-muted leading-relaxed mb-4">
                "{review.text}"
              </p>

              {/* Date */}
              <p className="text-xs text-text-muted">{review.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16">
        <p className="text-text-muted mb-6">
          Bergabunglah dengan ribuan pasien yang puas dengan hasil treatment kami
        </p>
        <a
          href={siteContent.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-accent text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          Mulai Transformasi Anda
        </a>
      </div>
    </section>
  );
};
