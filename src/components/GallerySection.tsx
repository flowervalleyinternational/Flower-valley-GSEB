'use client';

import { useState, useEffect, useCallback } from 'react';

const galleryItems = [
  {
    src: '/images/img_33_Radio_Mirchi.webp',
    alt: 'Radio Mirchi',
    caption: 'Radio Mirchi',
  },
  {
    src: '/images/img_34_Radio_Mirchi.webp',
    alt: 'Radio Mirchi',
    caption: 'Radio Mirchi',
  },
  {
    src: '/images/img_35_Teachers_Day.webp',
    alt: 'Teachers Day',
    caption: 'Teachers Day',
  },
  {
    src: '/images/img_36_Prayer.webp',
    alt: 'Prayer',
    caption: 'Prayer',
  },
  {
    src: '/images/img_37_Art_Wall.webp',
    alt: 'Art Wall',
    caption: 'Art Wall',
  },
  {
    src: '/images/img_38_Library.webp',
    alt: 'Library',
    caption: 'Library',
  },
  {
    src: '/images/img_39_Summer_Camp.webp',
    alt: 'Summer Camp',
    caption: 'Summer Camp',
  },
  {
    src: '/images/img_40_Summer_Camp.webp',
    alt: 'Summer Camp',
    caption: 'Summer Camp',
  },
  {
    src: '/images/img_41_Group_Photo.webp',
    alt: 'Group Photo',
    caption: 'Group Photo',
  },
  {
    src: '/images/img_29_Vijayadashami_Play.webp',
    alt: 'Vijayadashami Play',
    caption: 'Vijayadashami Play',
  },
  {
    src: '/images/img_30_School_Play.webp',
    alt: 'School Play',
    caption: 'School Play',
  },
  {
    src: '/images/img_31_teachers_day.webp',
    alt: 'teachers day',
    caption: 'teachers day',
  },
  {
    src: '/images/img_32.webp',
    alt: 'Vijayadashami Celebration',
    caption: '',
  },
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(4);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth <= 767) {
        setSlidesPerView(1);
      } else if (window.innerWidth <= 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(4);
      }
    };
    updateSlidesPerView();
    window.addEventListener('resize', updateSlidesPerView);
    return () => window.removeEventListener('resize', updateSlidesPerView);
  }, []);

  const maxStart = Math.max(0, galleryItems.length - slidesPerView);
  const clampedStart = Math.min(activeIndex, maxStart);

  const nextAuto = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  }, [maxStart]);

  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return;
    const timer = setInterval(nextAuto, 5000);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, nextAuto]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const gapPx = slidesPerView === 1 ? 0 : slidesPerView === 2 ? 20 : 30;
  const translateCss = `translate3d(calc(-${clampedStart} * ((100% + ${gapPx}px) / ${slidesPerView})), 0px, 0px)`;

  return (
    <div
      id="gallery"
      className="elementor-element elementor-element-2eddc91 e-flex e-con-boxed e-con e-parent"
      data-id="2eddc91"
      data-element_type="container"
    >
      <div className="e-con-inner">
        {/* Section Title */}
        <div
          className="elementor-element elementor-element-6f39cea e-con-full e-flex e-con e-child"
          data-id="6f39cea"
        >
          <div
            className="elementor-element elementor-element-b6c69d9 section-title elementor-widget elementor-widget-heading reveal-up"
            data-id="b6c69d9"
          >
            <h3 className="elementor-heading-title elementor-size-default">
              Image Gallery
            </h3>
          </div>
          <div
            className="elementor-element elementor-element-83b3e0b elementor-widget elementor-widget-heading reveal-up delay-100"
            data-id="83b3e0b"
          >
            <h2 className="elementor-heading-title elementor-size-default">
              A World of Learning, Fun &amp;
              <br />
              Happiness
            </h2>
          </div>
        </div>

        {/* Image Carousel */}
        <div
          className="elementor-element elementor-element-a57ad9a e-con-full e-flex e-con e-child"
          data-id="a57ad9a"
        >
          <div
            className="elementor-element elementor-element-1210cd7 gallery-slider elementor-pagination-position-outside elementor-widget elementor-widget-image-carousel e-widget-swiper"
            data-id="1210cd7"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal"
              role="region"
              aria-roledescription="carousel"
              aria-label="Image Carousel"
            >
              <div
                className="elementor-image-carousel swiper-wrapper"
                style={{ transform: translateCss }}
              >
                {galleryItems.map((item, idx) => (
                  <div
                    key={item.src}
                    className="swiper-slide"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} / ${galleryItems.length}`}
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <figure className="swiper-slide-inner">
                      <img
                        decoding="async"
                        className="swiper-slide-image"
                        src={item.src}
                        alt={item.alt}
                      />
                      {item.caption && (
                        <figcaption className="elementor-image-carousel-caption">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  </div>
                ))}
              </div>

              <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal">
                {galleryItems.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`dot-${item.src}`}
                      type="button"
                      onClick={() => setActiveIndex(Math.min(idx, maxStart))}
                      className={`swiper-pagination-bullet${
                        isActive ? ' swiper-pagination-bullet-active' : ''
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="home-gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Preview"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="home-gallery-lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            className="home-gallery-lightbox-nav home-gallery-lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + galleryItems.length) % galleryItems.length
              );
            }}
            aria-label="Previous image"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="home-gallery-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[lightboxIndex].src}
              alt={galleryItems[lightboxIndex].alt}
              className="home-gallery-lightbox-img"
            />
            {galleryItems[lightboxIndex].caption && (
              <p className="home-gallery-lightbox-caption">
                {galleryItems[lightboxIndex].caption}
              </p>
            )}
          </div>

          <button
            type="button"
            className="home-gallery-lightbox-nav home-gallery-lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % galleryItems.length);
            }}
            aria-label="Next image"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
