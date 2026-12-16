'use client';

import { useRef } from 'react';
import Link from 'next/link';

const cards = [
  {
    id: 'fdf076e',
    number: '01',
    title: 'Concept',
    description:
      'We emphasize conceptual learning in alignment with the principles of the National Education Policy (NEP). Our teaching approach focuses on understanding concepts rather than rote memorization, enabling students to apply their knowledge in real-life situations.',
    variant: 'is-accent',
    numberFirst: false,
    delayClass: '',
  },
  {
    id: '9a9baec',
    number: '02',
    title: 'Collaboration',
    description:
      'At Flower International School, we promote collaboration as per NEP by encouraging teamwork, peer learning and active participation, helping students develop communication and social skills.',
    variant: 'is-gradient',
    numberFirst: false,
    delayClass: 'delay-100',
  },
  {
    id: '6c52378',
    number: '03',
    title: 'Critical Thinking',
    description:
      'We promote critical thinking and research-based learning as per NEP, encouraging inquiry, analysis and independent exploration to help students develop deeper understanding and problem-solving skills.',
    variant: 'is-gradient',
    numberFirst: true,
    delayClass: 'delay-200',
  },
  {
    id: '7859d1b',
    number: '04',
    title: 'Creativity',
    description:
      'We nurture creativity as per NEP by encouraging imagination, innovation, and expression through diverse learning experiences, helping students think independently and explore new ideas.',
    variant: 'is-accent',
    numberFirst: true,
    delayClass: 'delay-300',
  },
];

export default function FourCsSection() {
  const rippleRef = useRef<HTMLSpanElement>(null);

  const updateRippleOrigin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!rippleRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rippleRef.current.style.left = `${e.clientX - rect.left}px`;
    rippleRef.current.style.top = `${e.clientY - rect.top}px`;
  };

  return (
    <div
      id="pedagogy"
      className="elementor-element elementor-element-302d659 e-flex e-con-boxed e-con e-parent"
      data-id="302d659"
      data-element_type="container"
    >
      <div className="e-con-inner">
        {/* Left Column: Future Ready Skills / 4 C's Concept */}
        <div
          className="elementor-element elementor-element-7533c42 e-con-full e-flex e-con e-child"
          data-id="7533c42"
        >
          <div
            className="elementor-element elementor-element-439861f section-title elementor-widget elementor-widget-heading reveal-up"
            data-id="439861f"
          >
            <h3 className="elementor-heading-title elementor-size-default">
              Future Ready Skills
            </h3>
          </div>

          <div
            className="elementor-element elementor-element-67369ad elementor-widget elementor-widget-heading reveal-up delay-100"
            data-id="67369ad"
          >
            <h2 className="elementor-heading-title elementor-size-default">
              4C&apos;s concept : Communication, Collaboration, Critical
              Thinking and Creativity
            </h2>
          </div>

          <div
            className="elementor-element elementor-element-bb7caf2 elementor-widget elementor-widget-text-editor reveal-up delay-150"
            data-id="bb7caf2"
          >
            <p>
              At FVIS we emphasize these skills as fundamental for 21st-century
              learning, ensuring a comprehensive and meaningful educational
              journey for our students.
            </p>
            <p>
              Floryites are Critical thinkers who questions, claims and seeks
              truth. They think in a way that’s unique to them. They are
              Collaborators who work in groups and create something bigger and
              better than they can on their own. At FVIS, floryites communicates
              efficiently to convey their ideas.
            </p>
          </div>

          <div
            className="elementor-element elementor-element-85786b0 e-con-full e-flex e-con e-child reveal-up delay-200"
            data-id="85786b0"
          >
            <div
              className="elementor-element elementor-element-56a120a elementor-widget elementor-widget-elementskit-creative-button"
              data-id="56a120a"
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
                        Learn More
                      </span>
                      <span ref={rippleRef} className="ekit_position_aware_bg" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="elementor-element elementor-element-8e6cee8 why-choose-contact-item ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box"
              data-id="8e6cee8"
            >
              <div className="ekit-wid-con">
                <a href="tel:+917567663000" className="ekit_global_links">
                  <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                    <div className="elementskit-box-header">
                      <div className="elementskit-info-box-icon text-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M5.9707 4.16895C5.97069 3.99947 5.90395 3.8367 5.78516 3.71582L3.75684 1.6875L3.65723 1.60742C3.55112 1.538 3.42647 1.50005 3.29785 1.5C3.12614 1.5 2.96068 1.56746 2.83789 1.6875L2.375 2.16113L2.36817 2.16797C1.89115 2.63877 1.59086 3.25958 1.51758 3.92578C1.44474 4.58817 1.60109 5.25518 1.95996 5.81641L2.37598 6.41504C4.49072 9.37682 7.11971 11.9378 10.1396 13.9756C10.7012 14.3352 11.3692 14.4918 12.0322 14.4189C12.6985 14.3456 13.3193 14.0445 13.79 13.5674L13.7959 13.5615L14.2705 13.0967C14.3901 12.9739 14.458 12.8099 14.458 12.6387C14.458 12.4699 14.3926 12.3077 14.2764 12.1855L12.2295 10.1602C12.1088 10.0425 11.9468 9.97567 11.7783 9.97559C11.6089 9.97559 11.4461 10.0425 11.3252 10.1611L11.3242 10.1621C11.0146 10.4648 10.598 10.6348 10.165 10.6348C9.7321 10.6346 9.31632 10.4647 9.00684 10.1621L5.78906 6.94434C5.63596 6.79274 5.51388 6.61187 5.43067 6.41309C5.34696 6.21307 5.30371 5.99808 5.30371 5.78125C5.30375 5.56461 5.34706 5.35025 5.43067 5.15039C5.5133 4.95295 5.6335 4.77305 5.78516 4.62207C5.90397 4.50118 5.9707 4.33846 5.9707 4.16895ZM6.9707 4.16895C6.9707 4.60065 6.80164 5.01533 6.49902 5.32324L6.49317 5.3291C6.43326 5.38819 6.38504 5.45848 6.35254 5.53613C6.32009 5.61373 6.30375 5.69714 6.30371 5.78125C6.30371 5.86552 6.32001 5.94962 6.35254 6.02734C6.36882 6.06622 6.38958 6.10296 6.41309 6.1377L6.49317 6.23438L9.70606 9.44727L9.80567 9.52734C9.91174 9.59674 10.0365 9.63468 10.165 9.63477C10.3366 9.63477 10.5022 9.56733 10.625 9.44727C10.9328 9.14527 11.3471 8.97559 11.7783 8.97559C12.1559 8.97566 12.5202 9.10582 12.8115 9.34082L12.9316 9.44824L12.9336 9.44922L14.9795 11.4746L14.9854 11.4805C15.2879 11.79 15.458 12.2056 15.458 12.6387C15.458 13.0717 15.2879 13.4873 14.9854 13.7969L14.9775 13.8057L14.9766 13.8047L14.501 14.2695C13.8689 14.9101 13.0362 15.3146 12.1416 15.4131C11.247 15.5114 10.3452 15.2985 9.58887 14.8105L9.58008 14.8047C6.25306 12.5597 3.38543 9.69917 1.13184 6.37793L1.12598 6.36914C0.638142 5.61286 0.42505 4.71099 0.523439 3.81641C0.621845 2.92176 1.02538 2.08824 1.66602 1.45605L2.13086 0.980469L2.13867 0.97168C2.44831 0.668964 2.86483 0.5 3.29785 0.5C3.73078 0.500066 4.14648 0.669999 4.45606 0.972656L6.49902 3.01465C6.80162 3.32254 6.97069 3.73727 6.9707 4.16895Z" />
                        </svg>
                      </div>
                    </div>
                    <div className="box-body">
                      <h3 className="elementskit-info-box-title">Call Us!</h3>
                      <p>+(91) 75676 63000</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 4 C's 2x2 Grid with Center Rotating Circle */}
        <div
          className="elementor-element elementor-element-19fbdc3 e-con-full four-c-section e-flex e-con e-child"
          data-id="19fbdc3"
        >
          {cards.map((card) => {
            const textBlock = (
              <div className="elementor-element elementor-widget elementor-widget-icon-box">
                <div className="elementor-icon-box-wrapper">
                  <div className="elementor-icon-box-content">
                    <h3 className="elementor-icon-box-title">
                      <span>{card.title}</span>
                    </h3>
                    <p className="elementor-icon-box-description">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            );

            const numBlock = (
              <div className="four-c-home-num elementor-element elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default">
                  {card.number}
                </h2>
              </div>
            );

            return (
              <div
                key={card.id}
                className={`elementor-element elementor-element-${card.id} four-c-home-card ${card.variant} e-con-full e-flex e-con e-child reveal-up ${card.delayClass}`}
                data-id={card.id}
              >
                {card.numberFirst ? (
                  <>
                    {numBlock}
                    {textBlock}
                  </>
                ) : (
                  <>
                    {textBlock}
                    {numBlock}
                  </>
                )}
              </div>
            );
          })}

          {/* Center Rotating Circular 4 C's Concept Badge */}
          <div
            className="elementor-element elementor-element-3665ffb e-con-full e-transform elementor-hidden-mobile e-flex e-con e-child"
            data-id="3665ffb"
          >
            <div
              className="elementor-element elementor-element-5dd22ed play-video-circle elementor-widget elementor-widget-text-path"
              data-id="5dd22ed"
            >
              <div className="e-text-path">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="250.5"
                  height="250.5"
                  viewBox="0 0 250.5 250.5"
                >
                  <path
                    d="M.25,125.25a125,125,0,1,1,125,125,125,125,0,0,1-125-125"
                    id="e-path-5dd22ed"
                  />
                  <text>
                    <textPath
                      id="e-text-path-5dd22ed"
                      href="#e-path-5dd22ed"
                      startOffset="0%"
                    >
                      <a href="#pedagogy">
                        4 C’s concept * 4 C’s concept *{' '}
                      </a>
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
