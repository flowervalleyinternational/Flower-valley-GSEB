'use client';

import { useState, useEffect, useCallback } from 'react';

interface GalleryImage {
  src: string;
  title: string;
  alt: string;
  orientation: 'portrait' | 'landscape';
  width: number;
  height: number;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'eager' | 'lazy';
}

const skatingRoomPhotos: GalleryImage[] = [
  {
    src: '/images/IMG_0995-1-scaled.jpg',
    title: 'IMG_0995',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    fetchPriority: 'high',
  },
  {
    src: '/images/IMG_0990-scaled.webp',
    title: 'IMG_0990',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
  },
  {
    src: '/images/IMG_0991-scaled.webp',
    title: 'IMG_0991',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
  },
  {
    src: '/images/IMG_0994-scaled.webp',
    title: 'IMG_0994',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1920,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_0995-scaled.webp',
    title: 'IMG_0995',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_0996-scaled.webp',
    title: 'IMG_0996',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_0997-scaled.webp',
    title: 'IMG_0997',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_0986-scaled.webp',
    title: 'IMG_0986',
    alt: 'Flower Valley International School Skating Room',
    orientation: 'portrait',
    width: 1920,
    height: 2560,
    loading: 'lazy',
  },
];

/**
 * Skating Room 3-column photo gallery with interactive keyboard-accessible lightbox.
 */
export default function SkatingRoomGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + skatingRoomPhotos.length) % skatingRoomPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % skatingRoomPhotos.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  return (
    <>
      <div className="elementor-element elementor-element-c1cfbc1 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner">
          <div className="elementor-element elementor-element-8200075 e-con-full e-flex e-con e-child reveal-up delay-100">
            <div className="elementor-element elementor-element-5d43563 gallery-spacing-custom photo-gallery elementor-widget elementor-widget-image-gallery">
              <div className="elementor-image-gallery">
                <div
                  id="gallery-1"
                  className="gallery galleryid-9785 gallery-columns-3 gallery-size-full"
                >
                  {skatingRoomPhotos.map((photo, idx) => (
                    <figure key={photo.src} className="gallery-item">
                      <div className={`gallery-icon ${photo.orientation}`}>
                        <a
                          href={photo.src}
                          data-elementor-open-lightbox="yes"
                          data-elementor-lightbox-slideshow="5d43563"
                          data-elementor-lightbox-title={photo.title}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveIndex(idx);
                          }}
                        >
                          <img
                            fetchPriority={photo.fetchPriority}
                            loading={photo.loading}
                            decoding="async"
                            width={photo.width}
                            height={photo.height}
                            src={photo.src}
                            className="attachment-full size-full"
                            alt={photo.alt}
                          />
                        </a>
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fvis-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Skating Room Gallery Lightbox"
          onClick={closeLightbox}
        >
          <div className="fvis-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
            <span className="fvis-lightbox-counter">
              {activeIndex + 1} / {skatingRoomPhotos.length}
            </span>
            <button
              type="button"
              className="fvis-lightbox-close"
              aria-label="Close lightbox"
              onClick={closeLightbox}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="fvis-lightbox-nav fvis-lightbox-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="fvis-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={skatingRoomPhotos[activeIndex].src}
              alt={skatingRoomPhotos[activeIndex].alt}
              className="fvis-lightbox-img"
            />
          </div>

          <button
            type="button"
            className="fvis-lightbox-nav fvis-lightbox-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
