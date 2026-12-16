'use client';

import { useRef } from 'react';
import Link from 'next/link';

const reviewAvatars = [
  { id: 'dedc324', src: '/images/img_14.jpg', alt: 'Parent reviewer 1' },
  { id: '5ede4ab', src: '/images/img_16.jpg', alt: 'Parent reviewer 2' },
  { id: 'b1932c6', src: '/images/img_17.jpg', alt: 'Parent reviewer 3' },
];

function StarRating() {
  return (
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
        {[0, 1, 2, 3, 4].map((starIdx) => (
          <div key={starIdx} className="e-icon">
            <div className="e-icon-wrapper e-icon-marked">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const rippleRef = useRef<HTMLSpanElement>(null);

  const updateRippleOrigin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!rippleRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rippleRef.current.style.left = `${e.clientX - rect.left}px`;
    rippleRef.current.style.top = `${e.clientY - rect.top}px`;
  };

  return (
    <div
      id="about"
      className="elementor-element elementor-element-2d26797 e-flex e-con-boxed e-con e-parent"
      data-id="2d26797"
      data-element_type="container"
    >
      <div className="e-con-inner">
        {/* Left Column: Review Pill, Vertical Text & Overlapping Images */}
        <div
          className="elementor-element elementor-element-9526d42 e-con-full e-flex e-con e-child reveal-left"
          data-id="9526d42"
        >
          <div
            className="elementor-element elementor-element-46eb0bf e-con-full e-flex e-con e-child"
            data-id="46eb0bf"
          >
            <div
              className="elementor-element elementor-element-074ca7a e-con-full e-flex e-con e-child"
              data-id="074ca7a"
            >
              <div
                className="elementor-element elementor-element-22fc52c e-con-full e-flex e-con e-child"
                data-id="22fc52c"
              >
                <div
                  className="elementor-element elementor-element-db864df e-con-full e-flex e-con e-child"
                  data-id="db864df"
                >
                  {reviewAvatars.map((avatar) => (
                    <div
                      key={avatar.id}
                      className={`elementor-element elementor-element-${avatar.id} at-shiny-glass-effect elementor-widget elementor-widget-image`}
                      data-id={avatar.id}
                    >
                      <img
                        decoding="async"
                        width={50}
                        height={50}
                        src={avatar.src}
                        alt={avatar.alt}
                      />
                    </div>
                  ))}
                </div>

                <div
                  className="elementor-element elementor-element-d76ec07 e-con-full e-flex e-con e-child"
                  data-id="d76ec07"
                >
                  <div
                    className="elementor-element elementor-element-1645d4e elementor-widget elementor-widget-rating"
                    data-id="1645d4e"
                  >
                    <StarRating />
                  </div>
                  <div
                    className="elementor-element elementor-element-e7fa144 elementor-widget elementor-widget-heading"
                    data-id="e7fa144"
                  >
                    <p className="elementor-heading-title elementor-size-default">
                      4.9 / 5 kinds Reviews
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="elementor-element elementor-element-34dc838 about-client-review elementor-widget elementor-widget-heading"
                data-id="34dc838"
              >
                <p className="elementor-heading-title elementor-size-default">
                  5200+ five star reviews
                </p>
              </div>
            </div>

            <div
              className="elementor-element elementor-element-24cfa3e e-con-full e-flex e-con e-child"
              data-id="24cfa3e"
            >
              <div
                className="elementor-element elementor-element-9131630 at-shiny-glass-effect about-us-image-1 elementor-widget elementor-widget-image"
                data-id="9131630"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  width={557}
                  height={596}
                  src="/images/img_56.jpg"
                  alt="Students at Flower Valley International School"
                />
              </div>
            </div>
          </div>

          <div
            className="elementor-element elementor-element-24f86d2 e-con-full e-flex e-con e-child"
            data-id="24f86d2"
          >
            <div
              className="elementor-element elementor-element-8311166 at-shiny-glass-effect about-us-image-2 elementor-widget elementor-widget-image"
              data-id="8311166"
            >
              <img
                loading="lazy"
                decoding="async"
                width={302}
                height={280}
                src="/images/img_9.jpg"
                alt="Classroom activity at Flower Valley International School"
              />
            </div>
          </div>
        </div>

        {/* Right Column: FVIS @ a glance / About Us */}
        <div
          className="elementor-element elementor-element-2b13591 e-con-full e-flex e-con e-child"
          data-id="2b13591"
        >
          <div
            className="elementor-element elementor-element-e6c01c9 section-title elementor-widget elementor-widget-heading reveal-up"
            data-id="e6c01c9"
          >
            <h3 className="elementor-heading-title elementor-size-default">
              FVIS @ a glance
            </h3>
          </div>

          <div
            className="elementor-element elementor-element-140383b elementor-widget elementor-widget-heading reveal-up delay-100"
            data-id="140383b"
          >
            <h2 className="elementor-heading-title elementor-size-default">
              About Us
            </h2>
          </div>

          <div
            className="elementor-element elementor-element-34bf638 elementor-widget elementor-widget-text-editor reveal-up delay-150"
            data-id="34bf638"
          >
            <p>
              At Flower Valley International School, our journey through time is
              a story of growth, progress, and unwavering commitment to
              education. We take pride in our rich history, which has shaped us
              into the institution we are today.
            </p>
            <p>
              Flower Valley International School was established in the Year
              2010, with a vision to provide holistic development to each and
              every individual. Our founders envisioned a school that would not
              only impart knowledge but also instil values, character and a
              passion for learning in the hearts of our students.
            </p>
          </div>

          <div
            className="elementor-element elementor-element-9ba8a3d e-con-full e-flex e-con e-child reveal-up delay-200"
            data-id="9ba8a3d"
          >
            <div
              className="elementor-element elementor-element-5b2c6f6 elementor-widget elementor-widget-elementskit-creative-button"
              data-id="5b2c6f6"
            >
              <div className="elementor-widget-container">
                <div className="ekit-wid-con">
                  <div className="ekit-btn-wraper">
                    <Link
                      href="/fvis-at-a-glance"
                      className="ekit_creative_button ekit_position_aware"
                      onMouseEnter={updateRippleOrigin}
                      onMouseMove={updateRippleOrigin}
                    >
                      <span className="ekit_creative_button_icon_wrapper">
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
                      </span>
                      <span className="ekit_creative_button_text">
                        Know More About Us
                      </span>
                      <span ref={rippleRef} className="ekit_position_aware_bg" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
