'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const slides = [
  {
    repeaterId: '3cc3eaf',
    image: '/images/IMG_1949-scaled.jpg',
    label: 'IMG_1949',
    heading: 'Inspiring Learning, Creativity & Confidence',
    buttonText: 'Book A School Visit',
    buttonHref: '/contact-us',
  },
  {
    repeaterId: 'ba5e430',
    image: '/images/TCP_0202-scaled.webp',
    label: 'TCP_0202',
    heading: 'Building Bright Futures with Care & Learning',
    buttonText: 'Book A School Visit',
    buttonHref: '/contact-us',
  },
  {
    repeaterId: '5df2bd4',
    image: '/images/TCP_0380-scaled.jpg',
    label: 'TCP_0380',
    heading: 'Where Education Meets Inspiration',
    buttonText: 'Book A School Visit',
    buttonHref: '/contact-us',
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <div
      id="hero"
      className="elementor-element elementor-element-405ddd6 e-flex e-con-boxed e-con e-parent"
      data-id="405ddd6"
      data-element_type="container"
    >
      <div className="e-con-inner">
        <div
          className="elementor-element elementor-element-0364a57 elementor--v-position-middle elementor-arrows-position-inside elementor-pagination-position-inside elementor-widget elementor-widget-slides e-widget-swiper"
          data-id="0364a57"
          data-element_type="widget"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="elementor-slides-wrapper elementor-main-swiper swiper swiper-initialized swiper-horizontal"
            role="region"
            aria-roledescription="carousel"
            aria-label="Slides"
          >
            <div
              className="swiper-wrapper elementor-slides"
              style={{
                transform: `translate3d(-${currentSlide * 100}%, 0px, 0px)`,
                transitionDuration: '500ms',
              }}
            >
              {slides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={slide.repeaterId}
                    className={`elementor-repeater-item-${slide.repeaterId} swiper-slide${
                      isActive ? ' swiper-slide-active' : ''
                    }`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} / ${slides.length}`}
                  >
                    <div
                      className={`swiper-slide-bg elementor-ken-burns elementor-ken-burns--in${
                        isActive ? ' elementor-ken-burns--active' : ''
                      }`}
                      role="img"
                      aria-label={slide.label}
                      style={{ backgroundImage: `url('${slide.image}')` }}
                    />
                    <Link
                      href={slide.buttonHref}
                      className="swiper-slide-inner"
                    >
                      <div
                        className={`swiper-slide-contents${
                          isActive ? ' is-active' : ''
                        }`}
                      >
                        {index === 0 ? (
                          <h1 className="elementor-slide-heading">
                            {slide.heading}
                          </h1>
                        ) : (
                          <div className="elementor-slide-heading">
                            {slide.heading}
                          </div>
                        )}
                        <div className="elementor-button elementor-slide-button elementor-size-lg">
                          {slide.buttonText}
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="elementor-swiper-button elementor-swiper-button-prev"
              aria-label="Previous slide"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="elementor-swiper-button elementor-swiper-button-next"
              aria-label="Next slide"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal">
              {slides.map((slide, index) => (
                <button
                  key={slide.repeaterId}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  className={`swiper-pagination-bullet${
                    index === currentSlide ? ' swiper-pagination-bullet-active' : ''
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentSlide ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
