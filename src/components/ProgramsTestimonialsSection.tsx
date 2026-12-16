'use client';

import { useState, useEffect, useRef } from 'react';

const reviews = [
  {
    repeaterId: 'a834bb0',
    name: 'Kathryn Murphy',
    role: 'Family Member',
    image: '/images/programs-testimonial-2.jpg',
    text: '“My son loves coming to school every single day. The teachers are caring, environment is safe, and the activities are designed young children. We\'ve seen so much improvement in his communication and confidence.”',
  },
  {
    repeaterId: 'fc24c6d',
    name: 'Esther Howard',
    role: 'Family Member',
    image: '/images/programs-testimonial-1.jpg',
    text: '“My son loves coming to school every single day. The teachers are caring, environment is safe, and the activities are designed young children. We\'ve seen so much improvement in his communication and confidence.”',
  },
];

const awardLogos = [
  { src: '/images/img_77.svg', width: 176, height: 41, title: 'Award & Achievement 1' },
  { src: '/images/img_78.svg', width: 170, height: 41, title: 'Award & Achievement 2' },
  { src: '/images/img_75.svg', width: 170, height: 41, title: 'Award & Achievement 3' },
  { src: '/images/img_76.svg', width: 167, height: 41, title: 'Award & Achievement 4' },
  { src: '/images/img_77.svg', width: 176, height: 41, title: 'Award & Achievement 5' },
  { src: '/images/img_78.svg', width: 170, height: 41, title: 'Award & Achievement 6' },
];

export default function ProgramsTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ratingVal, setRatingVal] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const animateCounter = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 2000;
      const start = performance.now();
      const target = 4.9;
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setRatingVal(Number((target * eased).toFixed(1)));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setRatingVal(target);
        }
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateCounter();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <div
      id="testimonials"
      className="elementor-element elementor-element-ae29453 e-flex e-con-boxed e-con e-parent"
      data-id="ae29453"
      data-element_type="container"
    >
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-63077f4 e-flex e-con-boxed e-con e-child">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-551ae73 e-con-full e-flex e-con e-child">
              {/* Left Column: Heading & Google Rating */}
              <div className="elementor-element elementor-element-5d60aad e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-e01bbdd e-con-full e-flex e-con e-child">
                  <div className="elementor-element elementor-element-054fc37 section-title elementor-widget elementor-widget-heading reveal-up">
                    <h3 className="elementor-heading-title elementor-size-default">
                      Testimonials
                    </h3>
                  </div>

                  <div className="elementor-element elementor-element-dfa3487 elementor-widget elementor-widget-heading reveal-up delay-100">
                    <h2 className="elementor-heading-title elementor-size-default">
                      Hear what our happy parents are saying
                    </h2>
                  </div>
                </div>

                {/* Google Rating Summary */}
                <div
                  ref={counterRef}
                  className="elementor-element elementor-element-bac010c e-con-full e-flex e-con e-child"
                >
                  <div className="elementor-element elementor-element-575b506 elementor-view-default elementor-widget elementor-widget-icon">
                    <div className="elementor-icon-wrapper">
                      <div className="elementor-icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="54"
                          height="54"
                          viewBox="0 0 54 54"
                          fill="none"
                          aria-hidden="true"
                        >
                          <g clipPath="url(#clip0_176_421_programs)">
                            <path
                              d="M11.9675 32.631L10.0879 39.648L3.21775 39.7934C1.16459 35.9852 0 31.6282 0 26.9981C0 22.5208 1.08886 18.2987 3.01894 14.5811H3.02041L9.13676 15.7024L11.8161 21.782C11.2553 23.4169 10.9497 25.1719 10.9497 26.9981C10.9499 28.9801 11.3089 30.879 11.9675 32.631Z"
                              fill="#FBBB00"
                            />
                            <path
                              d="M53.5279 21.957C53.838 23.5903 53.9997 25.2771 53.9997 27.001C53.9997 28.934 53.7964 30.8196 53.4093 32.6384C52.0949 38.8276 48.6605 44.232 43.903 48.0565L43.9015 48.0551L36.1976 47.662L35.1073 40.8556C38.2642 39.0042 40.7313 36.1068 42.0309 32.6384H27.5933V21.957H42.2415H53.5279Z"
                              fill="#518EF8"
                            />
                            <path
                              d="M43.902 48.0539L43.9034 48.0554C39.2764 51.7745 33.3987 53.9998 27.0003 53.9998C16.718 53.9998 7.7784 48.2527 3.21803 39.7952L11.9678 32.6328C14.248 38.7181 20.1182 43.0501 27.0003 43.0501C29.9584 43.0501 32.7297 42.2504 35.1077 40.8544L43.902 48.0539Z"
                              fill="#28B446"
                            />
                            <path
                              d="M44.234 6.21591L35.4872 13.3768C33.0261 11.8384 30.1168 10.9498 27 10.9498C19.9622 10.9498 13.9821 15.4804 11.8162 21.7839L3.02041 14.583H3.01894C7.51254 5.91922 16.5649 0 27 0C33.5512 0 39.5579 2.3336 44.234 6.21591Z"
                              fill="#F14336"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_176_421_programs">
                              <rect width="54" height="54" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="elementor-element elementor-element-3c238fa e-con-full e-flex e-con e-child">
                    <div className="elementor-element elementor-element-ec01c50 e-con-full e-flex e-con e-child">
                      <div className="elementor-element elementor-element-638a2d6 elementor-widget__width-initial elementor-widget elementor-widget-counter">
                        <div className="elementor-counter">
                          <div className="elementor-counter-number-wrapper">
                            <span className="elementor-counter-number-prefix" />
                            <span className="elementor-counter-number">
                              {ratingVal.toFixed(1)}
                            </span>
                            <span className="elementor-counter-number-suffix">/5</span>
                          </div>
                        </div>
                      </div>

                      <div className="elementor-element elementor-element-5c7167a elementor-widget elementor-widget-rating">
                        <div
                          className="e-rating"
                          itemType="https://schema.org/Rating"
                          itemScope
                          itemProp="reviewRating"
                        >
                          <meta itemProp="worstRating" content="0" />
                          <meta itemProp="bestRating" content="5" />
                          <div
                            className="e-rating-wrapper"
                            itemProp="ratingValue"
                            content="5"
                            role="img"
                            aria-label="Rated 5 out of 5"
                          >
                            {[0, 1, 2, 3, 4].map((idx) => (
                              <div key={idx} className="e-icon">
                                <div className="e-icon-wrapper e-icon-marked">
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                  </svg>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="elementor-element elementor-element-6b35b4a elementor-widget elementor-widget-text-editor">
                      <p>Based on 250 review</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Stacked Testimonial Card Carousel */}
              <div className="elementor-element elementor-element-36e73a0 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-8782c7b e-con-full testimonial-slider-box e-flex e-con e-child">
                  <div className="elementor-element elementor-element-656ee1a testimonial-item elementor-widget elementor-widget-elementskit-testimonial">
                    <div className="ekit-wid-con">
                      <div className="elementskit-testimonial-slider arrow_inside elementskit-default-testimonial">
                        <div className="ekit-main-swiper swiper swiper-initialized swiper-horizontal">
                          <div
                            className="swiper-wrapper"
                            style={{
                              transform: `translate3d(-${activeIndex * 100}%, 0px, 0px)`,
                            }}
                          >
                            {reviews.map((rev, idx) => (
                              <div
                                key={rev.repeaterId}
                                className={`swiper-slide${
                                  idx === activeIndex ? ' swiper-slide-active' : ''
                                }`}
                                role="group"
                                aria-label={`${idx + 1} / ${reviews.length}`}
                              >
                                <div className="swiper-slide-inner">
                                  <div
                                    className={`elemntskit-testimonial-item elementor-repeater-item-${rev.repeaterId}`}
                                  >
                                    <div className="elementskit-single-testimonial-slider">
                                      <div className="row ekit-row">
                                        <div className="ekit-col-6 elementkit-testimonial-col">
                                          <div className="elementskit-commentor-content">
                                            <div className="elementskit-client_logo">
                                              <img
                                                loading="lazy"
                                                decoding="async"
                                                width={112}
                                                height={16}
                                                src="/images/img_59.svg"
                                                className="elementskit-testimonial-client-logo"
                                                alt="5 Star Rating"
                                              />
                                            </div>
                                            <p>{rev.text}</p>
                                            <span className="elementskit-border-hr" />
                                            <span className="elementskit-profile-info">
                                              <strong className="elementskit-author-name">
                                                {rev.name}
                                              </strong>
                                              <span className="elementskit-author-des">
                                                {rev.role}
                                              </span>
                                            </span>
                                          </div>
                                        </div>

                                        <div className="ekit-col-6 elementkit-testimonial-col">
                                          <div className="elementskit-profile-image-card">
                                            <img
                                              loading="lazy"
                                              decoding="async"
                                              width={400}
                                              height={509}
                                              src={rev.image}
                                              alt={rev.name}
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={prevReview}
                          className="swiper-navigation-button swiper-button-prev"
                          aria-label="Previous slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="14"
                            viewBox="0 0 18 14"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M1 5.66006C3.438 5.66006 5.66 3.439 5.66 1V0H7.66V1C7.66 2.774 6.882 4.438 5.661 5.66006H18V7.66006H5.661C6.882 8.88206 7.66 10.5461 7.66 12.3201V13.3201H5.66V12.3201C5.66 9.88106 3.438 7.66006 1 7.66006H0V5.66006H1Z"
                            />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={nextReview}
                          className="swiper-navigation-button swiper-button-next"
                          aria-label="Next slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M17.908 8.96934C15.4978 8.96934 13.3011 6.68213 13.3011 4.17043V3.14062H11.3238V4.17043C11.3238 5.99731 12.093 7.71091 13.3001 8.96934L1.10156 8.96934L1.10156 11.029L13.3001 11.029C12.093 12.2874 11.3238 14.001 11.3238 15.8279V16.8577H13.3011V15.8279C13.3011 13.3162 15.4978 11.029 17.908 11.029H18.8966V8.96934H17.908Z"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Award & Achievements Divider + Logo Strip */}
            <div className="elementor-element elementor-element-826eb4c e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-63ad650 e-con-full e-flex e-con e-child reveal-up">
                <div className="elementor-element elementor-element-3c7521b elementor-widget__width-initial elementor-hidden-mobile elementor-widget-divider">
                  <div className="elementor-divider">
                    <span className="elementor-divider-separator" />
                  </div>
                </div>

                <div className="elementor-element elementor-element-6a69986 elementor-widget elementor-widget-text-editor">
                  <div>Award &amp; Achievements</div>
                </div>

                <div className="elementor-element elementor-element-f142a34 elementor-widget__width-initial elementor-hidden-mobile elementor-widget-divider">
                  <div className="elementor-divider">
                    <span className="elementor-divider-separator" />
                  </div>
                </div>
              </div>

              <div className="elementor-element elementor-element-3759435 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-9e10aab company-supports-slider elementor-widget elementor-widget-elementskit-client-logo">
                  <div className="ekit-wid-con">
                    <div className="elementskit-clients-slider simple_logo_image">
                      <div className="company-supports-track">
                        {awardLogos.map((logo, idx) => (
                          <div
                            key={`${logo.src}-${idx}`}
                            className="elementskit-client-slider-item"
                          >
                            <div className="swiper-slide-inner">
                              <div className="single-client image-switcher" title={logo.title}>
                                <div className="content-image">
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    width={logo.width}
                                    height={logo.height}
                                    src={logo.src}
                                    alt={logo.title}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-right decorative illustration */}
            <div className="elementor-element elementor-element-fbccaea elementor-absolute our-testimonials-bg-img elementor-widget elementor-widget-image">
              <img
                loading="lazy"
                decoding="async"
                width={190}
                height={173}
                src="/images/img_79.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
