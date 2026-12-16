'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterItem {
  id: string;
  elementClass: string;
  title: string;
  target: number;
  suffix: string;
}

const counters: CounterItem[] = [
  {
    id: 'creative-play',
    elementClass: 'elementor-element-bf32fb9',
    title: 'Daily activity focus on creative play.',
    target: 80,
    suffix: '%',
  },
  {
    id: 'certified-staff',
    elementClass: 'elementor-element-5a3c1a5',
    title: 'Certified & trained early childhood.',
    target: 100,
    suffix: '%',
  },
  {
    id: 'happy-children',
    elementClass: 'elementor-element-cdc4054',
    title: 'Happy Children nurtured & thriving.',
    target: 500,
    suffix: '',
  },
];

const playgroupHighlights = [
  'Safe, friendly, and engaging classroom environment',
  'Caring educators who offer individual attention',
  'Guide activity to support early motor development',
  'Introduction to color shape and simple concepts',
];

const programCards = [
  {
    elementClass: 'elementor-element-ad4dd2b',
    headingClass: 'elementor-element-9000df5',
    title: 'Fun Activities',
    delayClass: '',
  },
  {
    elementClass: 'elementor-element-99e1a05',
    headingClass: 'elementor-element-8619b73',
    title: 'Classroom Fun',
    delayClass: 'delay-100',
  },
  {
    elementClass: 'elementor-element-c71e0a6',
    headingClass: 'elementor-element-7991bb9',
    title: 'Learning Time',
    delayClass: 'delay-200',
  },
];

const faqItems = [
  {
    id: 'faq-0',
    question: 'What age group do you accept for admission?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
  {
    id: 'faq-1',
    question: 'Is the school environment safe for children?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
  {
    id: 'faq-2',
    question: 'How do you communicate important updates to parents regularly?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
  {
    id: 'faq-3',
    question: 'What documents are required for admission?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
  {
    id: 'faq-4',
    question: 'How do you ensure children feel safe and comfortable daily?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
  {
    id: 'faq-5',
    question: "How do teachers support each child's individual learning needs?",
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment where they can learn and play with complete confidence.",
  },
];

function CheckBadgeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="23"
      height="23"
      viewBox="0 0 23 23"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22.5 11.25C22.5 12.21 21.3206 13.0012 21.0844 13.8862C20.8406 14.8012 21.4575 16.0763 20.9944 16.8769C20.5238 17.6906 19.1081 17.7881 18.4481 18.4481C17.7881 19.1081 17.6906 20.5238 16.8769 20.9944C16.0763 21.4575 14.8012 20.8406 13.8862 21.0844C13.0012 21.3206 12.21 22.5 11.25 22.5C10.29 22.5 9.4987 21.3206 8.61375 21.0844C7.69875 20.8406 6.42375 21.4575 5.62313 20.9944C4.80938 20.5238 4.71187 19.1081 4.05188 18.4481C3.39188 17.7881 1.97625 17.6906 1.50563 16.8769C1.0425 16.0763 1.65938 14.8012 1.41563 13.8862C1.17938 13.0012 0 12.21 0 11.25C0 10.29 1.17938 9.4987 1.41563 8.61375C1.65938 7.69875 1.0425 6.42375 1.50563 5.62313C1.97625 4.80938 3.39188 4.71187 4.05188 4.05188C4.71187 3.39188 4.80938 1.97625 5.62313 1.50563C6.42375 1.0425 7.69875 1.65938 8.61375 1.41563C9.4987 1.17938 10.29 0 11.25 0C12.21 0 13.0012 1.17938 13.8862 1.41563C14.8012 1.65938 16.0763 1.0425 16.8769 1.50563C17.6906 1.97625 17.7881 3.39188 18.4481 4.05188C19.1081 4.71187 20.5238 4.80938 20.9944 5.62313C21.4575 6.42375 20.8406 7.69875 21.0844 8.61375C21.3206 9.4987 22.5 10.29 22.5 11.25Z"
        fill="#125875"
      />
      <path
        d="M14.5002 7.89754L10.2177 12.18L7.99765 9.9619C7.51578 9.48 6.7339 9.48 6.25204 9.9619C5.77016 10.4438 5.77016 11.2257 6.25204 11.7075L9.36639 14.8219C9.83519 15.2907 10.5964 15.2907 11.0652 14.8219L16.2439 9.6432C16.7258 9.16129 16.7258 8.37941 16.2439 7.89754C15.762 7.41566 14.982 7.41566 14.5002 7.89754Z"
        fill="white"
      />
    </svg>
  );
}

export default function SubjectsOfferedContentSection() {
  const countersRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(counters.map((c) => c.target));
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const container = countersRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setCounts(counters.map((c) => c.target));
      return;
    }

    let rafId: number | null = null;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 2000;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(counters.map((c) => Math.round(c.target * eased)));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setCounts(counters.map((c) => c.target));
        }
      };

      setCounts(counters.map(() => 0));
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="elementor-element elementor-element-e18c942 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-4a446f6 e-con-full e-flex e-con e-child">
          {/* Subjects Offered by Grade & Stream */}
          <div className="elementor-element elementor-element-77199c6 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-282ff07 elementor-widget elementor-widget-text-editor reveal-up">
              <p>
                <strong>Grades I -V</strong>
              </p>
              <ul>
                <li>
                  English,Mathematics,Hindi,Environmental Education,Gujarati,Computer{'\u00A0'}{' '}
                  {'\u00A0'}Art and craft,Library and{'\u00A0'}CCActivities
                </li>
              </ul>
              <p>
                <strong>Grades VI -VII</strong>
              </p>
              <ul>
                <li>
                  English,Mathematics,Science,Social Science.Hindi,Sanskrit,Gujarati
                  Computer,Library/CCA
                </li>
              </ul>
              <p>
                <strong>Grades XI/XII</strong>
              </p>
              <p>
                <strong>Science Stream</strong>
              </p>
              <p>
                <strong>Group – A:</strong>
              </p>
              <p>
                Physics, Chemistry, Mathematics, Computer Science / Physical Education /
                Biotechnology / Painting / Psychology
              </p>
              <p>
                <strong>Group – B:</strong>
              </p>
              <p>
                Physics, Chemistry, Biology, Physical Education / Biotechnology / Painting /
                Psychology
              </p>
              <p>
                <strong>Commerce Stream</strong>
              </p>
              <p>
                <strong>Group – A:</strong>
              </p>
              <p>
                (Commerce with Mathematics) Business Studies, Accountancy, Economics, Mathematics
              </p>
              <p>
                <strong>Group – B:</strong>
              </p>
              <p>
                (Commerce without Mathematics) Business Studies, Accountancy, Economics, Physical
                Education / Painting / Legal Studies / Entrepreneurship / Psychology / Applied
                Mathematics
              </p>
              <p>
                <strong>Humanities Stream</strong>
              </p>
              <p>
                History, Political Science, Economics / Geography Physical Education / Painting /
                Legal Studies / Psychology / Mathematics/Applied Mathematics, English is a
                compulsory subject for all the streams.
              </p>
            </div>
          </div>

          {/* Why parents love this program */}
          <div className="elementor-element elementor-element-79c1b61 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-37a5ab4 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default reveal-up">
                Why parents love this program
              </h2>
            </div>

            <div className="elementor-element elementor-element-4b5db00 elementor-widget elementor-widget-text-editor reveal-up">
              <p>
                Because it offers a perfect balance of fun, safety, early learning, and caring
                support—helping little ones feel comfortable and excited about coming to school every
                day.
              </p>
            </div>

            <div className="elementor-element elementor-element-15f6cf6 e-con-full e-flex e-con e-child">
              <div
                ref={countersRef}
                className="elementor-element elementor-element-a902c91 e-con-full e-flex e-con e-child"
              >
                {counters.map((counter, idx) => (
                  <div
                    key={counter.id}
                    className={`elementor-element ${counter.elementClass} elementor-widget elementor-widget-counter`}
                  >
                    <div className="elementor-counter">
                      <div className="elementor-counter-title">{counter.title}</div>
                      <div className="elementor-counter-number-wrapper">
                        <span className="elementor-counter-number-prefix" />
                        <span className="elementor-counter-number">{counts[idx]}</span>
                        <span className="elementor-counter-number-suffix">{counter.suffix}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="elementor-element elementor-element-efde5f8 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-cf79ad4 at-image-animation at-animation-image-style-1 at-shiny-glass-effect program-info-image image-height elementor-widget elementor-widget-image">
                  <img
                    fetchPriority="high"
                    decoding="async"
                    width={1536}
                    height={1024}
                    src="/images/Play-Area.png"
                    alt="Flower Valley International School Play Area"
                    className="attachment-full size-full wp-image-10754"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Playgroup program highlights */}
          <div className="elementor-element elementor-element-d6e4069 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-79ddb16 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default reveal-up">
                Playgroup program highlights
              </h2>
            </div>

            <div className="elementor-element elementor-element-f47c7cb elementor-widget elementor-widget-text-editor reveal-up">
              <p>
                Our Playgroup Program offers a warm, nurturing environment where children aged 2-3
                years begin their learning journey. Key highlights include hands-on activities that
                promote creativity and curiosity, development of basic social and communication
                skills, and guided play that enhances motor coordination and problem-solving
                abilities.
              </p>
            </div>

            <div className="elementor-element elementor-element-e35cab1 elementor-align-start column-2 elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list reveal-up delay-100">
              <ul className="elementor-icon-list-items">
                {playgroupHighlights.map((text) => (
                  <li key={text} className="elementor-icon-list-item">
                    <span className="elementor-icon-list-icon">
                      <CheckBadgeIcon />
                    </span>
                    <span className="elementor-icon-list-text">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="elementor-element elementor-element-ce33949 e-con-full e-flex e-con e-child">
              {programCards.map((card) => (
                <div
                  key={card.title}
                  className={`elementor-element ${card.elementClass} e-con-full e-flex e-con e-child reveal-up ${card.delayClass}`.trim()}
                >
                  <div
                    className={`elementor-element ${card.headingClass} elementor-widget__width-initial elementor-absolute at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading`}
                  >
                    <h3 className="elementor-heading-title elementor-size-default">
                      {card.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently asked questions */}
          <div className="elementor-element elementor-element-4c58aaf e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-6e716b8 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default reveal-up">
                Frequently asked questions
              </h2>
            </div>

            <div className="elementor-element elementor-element-e042768 faq-accordion elementor-widget elementor-widget-elementskit-accordion reveal-up">
              <div className="ekit-wid-con">
                <div className="elementskit-accordion accoedion-primary" id="accordion-6b0e6cdbdd18d">
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={item.id}
                        className={`elementskit-card ${isOpen ? 'active' : ''}`.trim()}
                      >
                        <div
                          className="elementskit-card-header"
                          id={`primaryHeading-${idx}-e042768`}
                          role="heading"
                          aria-level={3}
                        >
                          <button
                            type="button"
                            onClick={() => toggleFaq(idx)}
                            className={`ekit-accordion--toggler elementskit-btn-link ${isOpen ? '' : 'collapsed'}`.trim()}
                            aria-expanded={isOpen}
                            aria-controls={`Collapse-${item.id}`}
                          >
                            <span className="number" />
                            <span className="ekit-accordion-title">{item.question}</span>
                            <div className="ekit_accordion_icon_group">
                              <div className="ekit_accordion_normal_icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <circle cx="12" cy="12" r="12" fill="#125875" />
                                  <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M12.6661 16.9601C12.6661 15.3998 14.1468 13.9777 15.7728 13.9777L16.4395 13.9777L16.4395 12.6977L15.7728 12.6977C14.5901 12.6977 13.4808 13.1956 12.6661 13.977L12.6661 6.08008L11.3328 6.08008L11.3328 13.977C10.5181 13.1956 9.40878 12.6977 8.22611 12.6977L7.55945 12.6977L7.55945 13.9777L8.22611 13.9777C9.85211 13.9777 11.3328 15.3998 11.3328 16.9601L11.3328 17.6001L12.6661 17.6001L12.6661 16.9601Z"
                                    fill="white"
                                  />
                                </svg>
                              </div>
                              <div className="ekit_accordion_active_icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <circle cx="12" cy="12" r="12" fill="#FF7350" />
                                  <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M12.6661 7.03992C12.6661 8.60024 14.1468 10.0223 15.7728 10.0223L16.4395 10.0223L16.4395 11.3023L15.7728 11.3023C14.5901 11.3023 13.4808 10.8044 12.6661 10.023L12.6661 17.9199L11.3328 17.9199L11.3328 10.023C10.5181 10.8044 9.40878 11.3023 8.22611 11.3023L7.55945 11.3023L7.55945 10.0223L8.22611 10.0223C9.85211 10.0223 11.3328 8.60024 11.3328 7.03992L11.3328 6.39992L12.6661 6.39992L12.6661 7.03992Z"
                                    fill="white"
                                  />
                                </svg>
                              </div>
                            </div>
                          </button>
                        </div>

                        {isOpen && (
                          <div
                            id={`Collapse-${item.id}`}
                            className="show collapse"
                            role="region"
                            aria-labelledby={`primaryHeading-${idx}-e042768`}
                          >
                            <div className="elementskit-card-body ekit-accordion--content">
                              <p>{item.answer}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
