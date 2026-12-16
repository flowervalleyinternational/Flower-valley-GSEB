'use client';

import { useRef } from 'react';
import Link from 'next/link';

export default function ContactSection() {
  const rippleRef = useRef<HTMLSpanElement>(null);

  const updateRippleOrigin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!rippleRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rippleRef.current.style.left = `${e.clientX - rect.left}px`;
    rippleRef.current.style.top = `${e.clientY - rect.top}px`;
  };

  return (
    <div
      id="contact"
      className="elementor-element elementor-element-4d0a9e7 e-flex e-con-boxed e-con e-parent"
      data-id="4d0a9e7"
      data-element_type="container"
    >
      <div className="e-con-inner">
        <div
          className="elementor-element elementor-element-5f1867a e-flex e-con-boxed e-con e-child"
          data-id="5f1867a"
        >
          <div className="e-con-inner">
            {/* Left Column */}
            <div
              className="elementor-element elementor-element-0ff9b83 e-con-full e-flex e-con e-child"
              data-id="0ff9b83"
            >
              <div
                className="elementor-element elementor-element-010d7ca section-title highlighted-section-title elementor-widget elementor-widget-heading reveal-up"
                data-id="010d7ca"
              >
                <h3 className="elementor-heading-title elementor-size-default">
                  Get Started Today
                </h3>
              </div>

              <div
                className="elementor-element elementor-element-ab3b574 elementor-widget elementor-widget-heading reveal-up delay-100"
                data-id="ab3b574"
              >
                <h2 className="elementor-heading-title elementor-size-default">
                  Let&apos;s connect and begin your child&apos;s learning
                  adventure
                </h2>
              </div>

              <div
                className="elementor-element elementor-element-70643db elementor-widget elementor-widget-text-editor reveal-up delay-150"
                data-id="70643db"
              >
                <p>
                  Take the first step toward a joyful, nurturing, and enriching
                  learning experience for your child. Reach out to us today, and
                  our friendly team will guide you through admissions, programs,
                  and everything you need to begin this exciting educational
                  journey.
                </p>
              </div>

              <div
                className="elementor-element elementor-element-d035841 e-con-full e-flex e-con e-child"
                data-id="d035841"
              >
                <div
                  className="elementor-element elementor-element-f4ccf6a cta-feature-box ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box reveal-up delay-200"
                  data-id="f4ccf6a"
                >
                  <div className="ekit-wid-con">
                    <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                      <div className="elementskit-box-header">
                        <div className="elementskit-info-box-icon text-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="30"
                            height="30"
                            viewBox="0 0 30 30"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M14.7832 5.89282C14.7831 3.64429 12.9604 1.82153 10.7119 1.82153C8.46345 1.8216 6.6407 3.64434 6.64062 5.89282C6.64062 8.14137 8.4634 9.96404 10.7119 9.96411C12.9605 9.96411 14.7832 8.14142 14.7832 5.89282ZM16.2832 5.89282C16.2832 8.96983 13.7889 11.4641 10.7119 11.4641C7.63497 11.464 5.14062 8.96979 5.14062 5.89282C5.1407 2.81592 7.63502 0.321604 10.7119 0.321533C13.7889 0.321533 16.2831 2.81588 16.2832 5.89282Z" />
                            <path d="M10.2412 13.2697C11.9995 13.1864 13.7506 13.5506 15.3301 14.3273C15.7015 14.5102 15.8546 14.9597 15.6719 15.3312C15.489 15.7027 15.0396 15.8557 14.668 15.673C13.316 15.0082 11.8174 14.6965 10.3125 14.7678C8.80768 14.839 7.34555 15.2907 6.0625 16.0803C4.77943 16.8698 3.71738 17.9721 2.97559 19.2834C2.23379 20.5948 1.83605 22.0727 1.82031 23.5793V26.0353H7.49902C7.91308 26.0354 8.24887 26.3713 8.24902 26.7853C8.24902 27.1995 7.91317 27.5353 7.49902 27.5353H1.07031C0.656099 27.5353 0.320312 27.1996 0.320312 26.7853V23.5637L0.329102 23.2336C0.398465 21.5882 0.857555 19.9813 1.66992 18.5451C2.53653 17.0131 3.7773 15.7254 5.27637 14.8029C6.77524 13.8806 8.48327 13.353 10.2412 13.2697Z" />
                            <path d="M24.9829 13.5215C25.1819 13.5214 25.3725 13.6006 25.5132 13.7412L29.4565 17.6836C29.5971 17.8241 29.6762 18.0151 29.6763 18.2139C29.6763 18.4127 29.597 18.6035 29.4565 18.7441L19.3638 28.8379C19.2478 28.9538 19.0965 29.0287 18.9341 29.0508L14.3706 29.6719C14.138 29.7035 13.9035 29.6243 13.7378 29.458C13.5721 29.2915 13.4942 29.0568 13.5269 28.8242L14.1694 24.2598L14.1958 24.1416C14.2316 24.0264 14.2953 23.9212 14.3814 23.835L24.4526 13.7422L24.5669 13.6475C24.6891 13.5659 24.8338 13.5216 24.9829 13.5215ZM15.6196 24.7168L15.1489 28.0518L18.481 27.5977L27.8647 18.2139L24.9829 15.332L15.6196 24.7168Z" />
                          </svg>
                        </div>
                      </div>
                      <div className="box-body">
                        <h3 className="elementskit-info-box-title">
                          Child-Centered Learning
                        </h3>
                        <p>
                          We design every activity, lesson, and environment
                          around each child.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="elementor-element elementor-element-da309df cta-feature-box ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box reveal-up delay-300"
                  data-id="da309df"
                >
                  <div className="ekit-wid-con">
                    <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                      <div className="elementskit-box-header">
                        <div className="elementskit-info-box-icon text-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M15.5381 6.85669C15.5379 6.32432 15.1057 5.89282 14.5732 5.89282C14.041 5.89306 13.6096 6.32446 13.6094 6.85669C13.6094 7.3891 14.0409 7.8213 14.5732 7.82153C15.1058 7.82153 15.5381 7.38924 15.5381 6.85669ZM17.0381 6.85669C17.0381 8.21768 15.9343 9.32153 14.5732 9.32153C13.2124 9.3213 12.1094 8.21753 12.1094 6.85669C12.1096 5.49603 13.2126 4.39306 14.5732 4.39282C15.9341 4.39282 17.0379 5.49589 17.0381 6.85669Z" />
                            <path d="M7.82324 16.2861C7.82324 16.227 7.77579 16.1789 7.7168 16.1787C7.65769 16.1787 7.60938 16.2269 7.60938 16.2861C7.6095 16.3451 7.6577 16.3926 7.7168 16.3926C7.77577 16.3924 7.82312 16.345 7.82324 16.2861ZM9.32324 16.2861C9.32312 17.1735 8.60419 17.8924 7.7168 17.8926C6.82928 17.8926 6.1095 17.1735 6.10938 16.2861C6.10938 15.3986 6.82915 14.6787 7.7168 14.6787C8.60432 14.6789 9.32324 15.3987 9.32324 16.2861Z" />
                            <path d="M8.67871 9.42822C8.67849 8.89586 8.24629 8.46436 7.71387 8.46436C7.18163 8.46458 6.75022 8.896 6.75 9.42822C6.75 9.96062 7.18148 10.3928 7.71387 10.3931C8.24643 10.3931 8.67871 9.96076 8.67871 9.42822ZM10.1787 9.42822C10.1787 10.7892 9.07484 11.8931 7.71387 11.8931C6.35308 11.8928 5.25 10.7891 5.25 9.42822C5.25022 8.06757 6.35321 6.96458 7.71387 6.96436C9.07471 6.96436 10.1785 8.06743 10.1787 9.42822Z" />
                            <path d="M7.49995 1.08765C9.50006 0.220921 11.7001 -0.0793525 13.8593 0.219485C16.0184 0.518332 18.0537 1.40481 19.7431 2.78199C21.4325 4.15927 22.7116 5.9745 23.4394 8.02906L23.5156 8.26734C23.678 8.82876 23.7217 9.41895 23.6416 9.99976C23.5499 10.6635 23.2992 11.2957 22.9121 11.8425C22.525 12.3894 22.0124 12.8353 21.4169 13.1423C20.8218 13.4492 20.1615 13.6077 19.4921 13.6062V13.6072H16.2841C15.6467 13.6055 15.0289 13.8304 14.5429 14.2429C14.0569 14.6557 13.7345 15.2296 13.6328 15.8591C13.5313 16.4884 13.658 17.1329 13.9892 17.6775C14.2791 18.1541 14.709 18.5268 15.2177 18.7459L15.4404 18.8308L15.4677 18.8396C15.9166 19.0064 16.3073 19.3004 16.5917 19.6853C16.8659 20.0564 17.0283 20.4973 17.0644 20.9568C17.1337 21.5024 17.0052 22.0551 16.7011 22.5134C16.3972 22.9717 15.9385 23.3054 15.4091 23.4539L15.4082 23.4529C14.3722 23.7469 13.3005 23.8961 12.2236 23.8933H12.2216V23.8923C10.0424 23.8911 7.90531 23.2914 6.0439 22.158C4.18209 21.0244 2.66762 19.4006 1.66597 17.4646C0.664434 15.5287 0.214 13.3549 0.364208 11.1804C0.514462 9.00598 1.25928 6.91432 2.51753 5.13452C3.77598 3.35463 5.49984 1.95439 7.49995 1.08765ZM13.6533 1.70484C11.7666 1.44378 9.84429 1.70637 8.09663 2.46363C6.34895 3.22098 4.84282 4.44456 3.74311 5.99976C2.64339 7.55517 1.99162 9.3836 1.8603 11.2839C1.72907 13.1842 2.12272 15.0844 2.998 16.7761C3.87334 18.4679 5.1972 19.8861 6.82417 20.8767C8.45108 21.8673 10.3188 22.3924 12.2236 22.3933H12.2255C13.1641 22.3959 14.0991 22.2671 15.0019 22.0105L15.0039 22.0095C15.187 21.9582 15.3461 21.8427 15.4511 21.6843C15.5562 21.5259 15.601 21.3348 15.5771 21.1462C15.5749 21.1292 15.5732 21.1117 15.5722 21.0945C15.5615 20.9075 15.4961 20.7276 15.3847 20.5769C15.2733 20.4262 15.1207 20.311 14.9453 20.2459H14.9443C14.0115 19.932 13.2188 19.2991 12.707 18.4578C12.19 17.6079 11.9937 16.6008 12.1523 15.6189C12.311 14.6373 12.8143 13.7441 13.5722 13.1003C14.3301 12.457 15.2929 12.1048 16.2871 12.1072H19.4941C19.9237 12.1084 20.3477 12.0062 20.7294 11.8093C21.1112 11.6125 21.4404 11.3268 21.6884 10.9763C21.9366 10.6258 22.0965 10.2202 22.1552 9.79468C22.2139 9.36925 22.1692 8.93565 22.0253 8.53101V8.53003C21.3893 6.73462 20.2721 5.14862 18.7958 3.94507C17.3194 2.7414 15.5402 1.96599 13.6533 1.70484Z" />
                          </svg>
                        </div>
                      </div>
                      <div className="box-body">
                        <h3 className="elementskit-info-box-title">
                          Regular Progress Updates
                        </h3>
                        <p>
                          We design every activity, lesson, and environment
                          around each child.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="elementor-element elementor-element-7673cab elementor-widget elementor-widget-elementskit-creative-button reveal-up delay-300"
                data-id="7673cab"
              >
                <div className="elementor-widget-container">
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
                        <span className="ekit_creative_button_text">
                          Get Started
                        </span>
                        <span
                          ref={rippleRef}
                          className="ekit_position_aware_bg"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Image */}
            <div
              className="elementor-element elementor-element-7a7cafa e-con-full e-flex e-con e-child"
              data-id="7a7cafa"
            >
              <div
                className="elementor-element elementor-element-c5c96f9 cta-box-image elementor-widget elementor-widget-image"
                data-id="c5c96f9"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  width={2560}
                  height={1706}
                  src="/images/img_50.jpg"
                  alt="Students at Flower Valley International School"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
