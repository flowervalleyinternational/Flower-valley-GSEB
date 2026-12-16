'use client';

import { useState, useEffect, useCallback } from 'react';

interface GalleryImage {
  src: string;
  title: string;
  caption: string;
  alt: string;
  orientation: 'portrait' | 'landscape';
  width: number;
  height: number;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'eager' | 'lazy';
}

const imageGalleryPhotos: GalleryImage[] = [
  {
    src: '/images/Image-4.jpeg',
    title: 'Image 4',
    caption: 'Go Green project',
    alt: 'Go Green project – Flower Valley International School',
    orientation: 'portrait',
    width: 1024,
    height: 1536,
    fetchPriority: 'high',
  },
  {
    src: '/images/Image-3.jpeg',
    title: 'Image 3',
    caption: 'Skating',
    alt: 'Skating – Flower Valley International School',
    orientation: 'landscape',
    width: 1600,
    height: 1200,
  },
  {
    src: '/images/Image-4-2.jpeg',
    title: 'Image 4 (2)',
    caption: 'Karate',
    alt: 'Karate – Flower Valley International School',
    orientation: 'landscape',
    width: 1600,
    height: 1200,
  },
  {
    src: '/images/IMG_8854-scaled.jpg',
    title: 'IMG_8854',
    caption: 'Sports',
    alt: 'Sports – Flower Valley International School',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7880-1-scaled.jpg',
    title: 'IMG_7880',
    caption: 'GuruPurnima celebration',
    alt: 'GuruPurnima celebration – Flower Valley International School',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7877-4-scaled.jpg',
    title: 'IMG_7877',
    caption: 'GuruPurnima celebration',
    alt: 'GuruPurnima celebration – Flower Valley International School',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7829-4-scaled.jpg',
    title: 'IMG_7829',
    caption: 'GuruPurnima celebration',
    alt: 'GuruPurnima celebration – Flower Valley International School',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7819-4-scaled.jpg',
    title: 'IMG_7819',
    caption: 'GuruPurnima celebration',
    alt: 'GuruPurnima celebration – Flower Valley International School',
    orientation: 'portrait',
    width: 1440,
    height: 2560,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7288-4-scaled.jpg',
    title: 'IMG_7288',
    caption: 'Kaushal Bodh- Food without fire',
    alt: 'Kaushal Bodh- Food without fire – Flower Valley International School',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7263-3-scaled.jpg',
    title: 'IMG_7263',
    caption: 'Kaushal Bodh- Tie and Dye',
    alt: 'Kaushal Bodh- Tie and Dye – Flower Valley International School',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7265-4-scaled.jpg',
    title: 'IMG_7265',
    caption: 'Kaushal Bodh- Tie and Dye',
    alt: 'Kaushal Bodh- Tie and Dye – Flower Valley International School',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
  {
    src: '/images/IMG_7238-3-scaled.jpg',
    title: 'IMG_7238',
    caption: 'Kaushal Bodh- Food without fire',
    alt: 'Kaushal Bodh- Food without fire – Flower Valley International School',
    orientation: 'landscape',
    width: 2560,
    height: 1440,
    loading: 'lazy',
  },
];

/**
 * Image Gallery 3-column photo gallery with captions and interactive keyboard-accessible lightbox.
 */
export default function ImageGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + imageGalleryPhotos.length) % imageGalleryPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % imageGalleryPhotos.length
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
                  className="gallery galleryid-152 gallery-columns-3 gallery-size-full"
                >
                  {imageGalleryPhotos.map((photo, idx) => (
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
                      {photo.caption && (
                        <figcaption className="wp-caption-text gallery-caption">
                          {photo.caption}
                        </figcaption>
                      )}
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
          aria-label="Image Gallery Lightbox"
          onClick={closeLightbox}
        >
          <div className="fvis-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
            <span className="fvis-lightbox-counter">
              {activeIndex + 1} / {imageGalleryPhotos.length}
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
              src={imageGalleryPhotos[activeIndex].src}
              alt={imageGalleryPhotos[activeIndex].alt}
              className="fvis-lightbox-img"
            />
            {imageGalleryPhotos[activeIndex].caption && (
              <p className="fvis-lightbox-caption">
                {imageGalleryPhotos[activeIndex].caption}
              </p>
            )}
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
