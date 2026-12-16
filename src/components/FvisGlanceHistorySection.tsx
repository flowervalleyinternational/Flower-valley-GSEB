'use client';

import { useRef } from 'react';
import Link from 'next/link';

const reviewAvatars = [
  { src: '/images/img_5.jpg', alt: 'Parent reviewer 1' },
  { src: '/images/img_6.jpg', alt: 'Parent reviewer 2' },
  { src: '/images/img_7.jpg', alt: 'Parent reviewer 3' },
];

function StarRating({ label = 'Rated 5 out of 5' }: { label?: string }) {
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
        aria-label={label}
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

export default function FvisGlanceHistorySection() {
  const rippleRef = useRef<HTMLSpanElement>(null);

  const updateRippleOrigin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!rippleRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rippleRef.current.style.left = `${e.clientX - rect.left}px`;
    rippleRef.current.style.top = `${e.clientY - rect.top}px`;
  };

  return (
    <div className="elementor-element elementor-element-2a2da26 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        {/* Left Column: Rating Card, Vertical Label & Overlapping Images */}
        <div className="elementor-element elementor-element-d04ec2e e-con-full e-flex e-con e-child reveal-left">
          <div className="elementor-element elementor-element-d5f5df3 e-con-full e-flex e-con e-child">
            {/* Left Floating Review Badge + Vertical Text */}
            <div className="elementor-element elementor-element-2568ae3 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-6f59fd9 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-24dd843 e-con-full e-flex e-con e-child">
                  {reviewAvatars.map((avatar, index) => (
                    <div
                      key={avatar.src}
                      className={`elementor-element ${
                        index === 0
                          ? 'elementor-element-3eed04b'
                          : index === 1
                          ? 'elementor-element-f0cce53'
                          : 'elementor-element-9c8ccf9'
                      } at-shiny-glass-effect`}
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

                <div className="elementor-element elementor-element-a0ac990 e-con-full e-flex e-con e-child">
                  <div className="elementor-element elementor-element-9696e8c elementor-widget elementor-widget-rating">
                    <StarRating />
                  </div>
                  <div className="elementor-element elementor-element-8ca1c14 elementor-widget elementor-widget-heading">
                    <p className="elementor-heading-title elementor-size-default">
                      4.9 / 5
                      <br />
                      Parents Reviews
                    </p>
                  </div>
                </div>
              </div>

              <div className="elementor-element elementor-element-9ed7168 about-client-review elementor-widget elementor-widget-heading">
                <p className="elementor-heading-title elementor-size-default">
                  2150+ five star reviews
                </p>
              </div>
            </div>

            {/* Primary Portrait Image */}
            <div className="elementor-element elementor-element-9c942a2 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-7952d59 at-shiny-glass-effect about-us-image-1 elementor-widget elementor-widget-image">
                <img
                  decoding="async"
                  width={1000}
                  height={1070}
                  src="/images/about-us-page-1.jpg"
                  alt="Flower Valley International School Campus"
                />
              </div>
            </div>
          </div>

          {/* Overlapping Secondary Image */}
          <div className="elementor-element elementor-element-3341c05 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-c52d5b7 at-shiny-glass-effect about-us-image-2 elementor-widget elementor-widget-image">
              <img
                loading="lazy"
                decoding="async"
                width={650}
                height={603}
                src="/images/about-us-page-image-2.jpg"
                alt="Students learning at Flower Valley International School"
              />
            </div>
          </div>
        </div>

        {/* Right Column: About Us History & Heritage */}
        <div className="elementor-element elementor-element-d9b84a1 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-eb6e66e section-title elementor-widget elementor-widget-heading reveal-up">
            <h3 className="elementor-heading-title elementor-size-default">
              About Us
            </h3>
          </div>

          <div className="elementor-element elementor-element-770542a elementor-widget elementor-widget-heading reveal-up delay-100">
            <h2 className="elementor-heading-title elementor-size-default">
              Our History &amp; Heritage
            </h2>
          </div>

          <div className="elementor-element elementor-element-562abb4 elementor-widget elementor-widget-text-editor reveal-up delay-150">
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
              <br />
              <br />
              Over the years, we have achieved numerous milestones. From our
              first graduating class to the expansion of our campus, each
              achievement represents a testament to the dedication of our
              faculty, staff and students. We take pride in our students’
              accomplishments, both academically and in extracurricular
              activities.
            </p>
          </div>

          {/* CTA Button + Mini Rating Bar */}
          <div className="elementor-element elementor-element-0276568 e-con-full e-flex e-con e-child reveal-up delay-200">
            <div className="elementor-element elementor-element-8e963d8 elementor-widget elementor-widget-elementskit-creative-button">
              <div className="ekit-wid-con">
                <div className="ekit-btn-wraper">
                  <Link
                    href="/contact-us"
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
                    <span className="ekit_creative_button_text">Contact Us</span>
                    <span ref={rippleRef} className="ekit_position_aware_bg" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="elementor-element elementor-element-4023521 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-55b3cec e-con-full e-flex e-con e-child">
                {reviewAvatars.map((avatar, index) => (
                  <div
                    key={`mini-${avatar.src}`}
                    className={`elementor-element ${
                      index === 0
                        ? 'elementor-element-0b81565'
                        : index === 1
                        ? 'elementor-element-4864e19'
                        : 'elementor-element-e7ed7b9'
                    } at-shiny-glass-effect`}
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

              <div className="elementor-element elementor-element-caa8c01 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-1f23edb elementor-widget elementor-widget-rating">
                  <StarRating />
                </div>
                <div className="elementor-element elementor-element-b42094c elementor-widget elementor-widget-heading">
                  <p className="elementor-heading-title elementor-size-default">
                    4.9 / 5 kinds Reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
