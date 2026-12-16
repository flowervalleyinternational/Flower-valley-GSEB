'use client';

import { useState } from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    id: 'c6eb2fa6b10db48589ba',
    question: 'What age group do you accept for admission?',
    answer:
      'We accept students starting from Jr. K.G. (3+ years completed as on 1st June) through Senior Secondary grades in accordance with NEP age guidelines.',
  },
  {
    id: '30dff186b10db48589ba',
    question: 'Is the school environment safe for children?',
    answer:
      "Yes, absolutely. Your child's safety is our highest priority, and we have created a secure, nurturing environment with supervised facilities where they can learn and play with complete confidence.",
  },
  {
    id: 'edf99c76b10db48589ba',
    question: 'How do you communicate important updates to parents regularly?',
    answer:
      'We share regular updates through school circulars, parent-teacher meetings, the academic calendar, and direct office communication from 8:00 AM to 4:00 PM.',
  },
  {
    id: 'd70ec816b10db48589ba',
    question: 'What documents are required for admission?',
    answer:
      "Typically, a child's birth certificate, recent passport-size photographs, address proof, and previous school Transfer Certificate / report card (where applicable) are required.",
  },
  {
    id: '73706296b10db48589ba',
    question: 'How do you ensure children feel safe and comfortable daily?',
    answer:
      'Our educators maintain warm, student-friendly classrooms, age-appropriate routines, and attentive supervision across indoor and outdoor activity spaces.',
  },
  {
    id: 'ef48b8d6b10db48589ba',
    question: "How do teachers support each child's individual learning needs?",
    answer:
      'Teachers use activity-based learning, small-group interaction, and continuous Holistic Report Card assessments to support each child at their own pace.',
  },
];

export default function ProgramsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div
      className="elementor-element elementor-element-8322aaa e-flex e-con-boxed e-con e-parent"
      data-id="8322aaa"
      data-element_type="container"
    >
      <div className="e-con-inner">
        {/* Left Sticky Column */}
        <div className="elementor-element elementor-element-cabba7d e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-218164d e-con-full sticky-column e-flex e-con e-child">
            <div className="elementor-element elementor-element-bbcb48a e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-5b6aa58 section-title elementor-widget elementor-widget-heading reveal-up">
                <h3 className="elementor-heading-title elementor-size-default">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="elementor-element elementor-element-ddd62a7 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                  Your important question answered right here
                </h2>
              </div>

              {/* Contact Info Card */}
              <div className="elementor-element elementor-element-adecde5 e-con-full e-flex e-con e-child reveal-up delay-150">
                <div className="elementor-element elementor-element-3e15f49 e-con-full e-flex e-con e-child">
                  <div className="elementor-element elementor-element-5f07f99 ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box">
                    <div className="ekit-wid-con">
                      <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                        <div className="elementskit-box-header">
                          <div className="elementskit-info-box-icon text-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 320 512"
                              width="20"
                              height="24"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M80 160c0-35.3 28.7-64 64-64h32c35.3 0 64 28.7 64 64v3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74V320c0 17.7 14.3 32 32 32s32-14.3 32-32v-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7V160c0-70.7-57.3-128-128-128H144C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z" />
                            </svg>
                          </div>
                        </div>
                        <div className="box-body">
                          <h3 className="elementskit-info-box-title">
                            Find Quick Answers to Common Questions
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="elementor-element elementor-element-49a0c65 e-con-full e-flex e-con e-child">
                    <div className="elementor-element elementor-element-af45ef7 ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box">
                      <div className="ekit-wid-con">
                        <a className="ekit_global_links" href="tel:+917567663000">
                          <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                            <div className="elementskit-box-header">
                              <div className="elementskit-info-box-icon text-center">
                                <svg fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                  <path d="M5.9707 4.16895C5.97069 3.99947 5.90395 3.8367 5.78516 3.71582L3.75684 1.6875L3.65723 1.60742C3.55112 1.538 3.42647 1.50005 3.29785 1.5C3.12614 1.5 2.96068 1.56746 2.83789 1.6875L2.375 2.16113L2.36817 2.16797C1.89115 2.63877 1.59086 3.25958 1.51758 3.92578C1.44474 4.58817 1.60109 5.25518 1.95996 5.81641L2.37598 6.41504C4.49072 9.37682 7.11971 11.9378 10.1396 13.9756C10.7012 14.3352 11.3692 14.4918 12.0322 14.4189C12.6985 14.3456 13.3193 14.0445 13.79 13.5674L13.7959 13.5615L14.2705 13.0967C14.3901 12.9739 14.458 12.8099 14.458 12.6387C14.458 12.4699 14.3926 12.3077 14.2764 12.1855L12.2295 10.1602C12.1088 10.0425 11.9468 9.97567 11.7783 9.97559C11.6089 9.97559 11.4461 10.0425 11.3252 10.1611L11.3242 10.1621C11.0146 10.4648 10.598 10.6348 10.165 10.6348C9.7321 10.6346 9.31632 10.4647 9.00684 10.1621L5.78906 6.94434C5.63596 6.79274 5.51388 6.61187 5.43067 6.41309C5.34696 6.21307 5.30371 5.99808 5.30371 5.78125C5.30375 5.56461 5.34706 5.35025 5.43067 5.15039C5.5133 4.95295 5.6335 4.77305 5.78516 4.62207C5.90397 4.50118 5.9707 4.33846 5.9707 4.16895ZM6.9707 4.16895C6.9707 4.60065 6.80164 5.01533 6.49902 5.32324L6.49317 5.3291C6.43326 5.38819 6.38504 5.45848 6.35254 5.53613C6.32009 5.61373 6.30375 5.69714 6.30371 5.78125C6.30371 5.86552 6.32001 5.94962 6.35254 6.02734C6.36882 6.06622 6.38958 6.10296 6.41309 6.1377L6.49317 6.23438L9.70606 9.44727L9.80567 9.52734C9.91174 9.59674 10.0365 9.63468 10.165 9.63477C10.3366 9.63477 10.5022 9.56733 10.625 9.44727C10.9328 9.14527 11.3471 8.97559 11.7783 8.97559C12.1559 8.97566 12.5202 9.10582 12.8115 9.34082L12.9316 9.44824L12.9336 9.44922L14.9795 11.4746L14.9854 11.4805C15.2879 11.79 15.458 12.2056 15.458 12.6387C15.458 13.0717 15.2879 13.4873 14.9854 13.7969L14.9775 13.8057L14.9766 13.8047L14.501 14.2695C13.8689 14.9101 13.0362 15.3146 12.1416 15.4131C11.247 15.5114 10.3452 15.2985 9.58887 14.8105L9.58008 14.8047C6.25306 12.5597 3.38543 9.69917 1.13184 6.37793L1.12598 6.36914C0.638142 5.61286 0.42505 4.71099 0.523439 3.81641C0.621845 2.92176 1.02538 2.08824 1.66602 1.45605L2.13086 0.980469L2.13867 0.97168C2.44831 0.668964 2.86483 0.5 3.29785 0.5C3.73078 0.500066 4.14648 0.669999 4.45606 0.972656L6.49902 3.01465C6.80162 3.32254 6.97069 3.73727 6.9707 4.16895Z" />
                                </svg>
                              </div>
                            </div>
                            <div className="box-body">
                              <p>+(91) 75676 63000</p>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>

                    <div className="elementor-element elementor-element-4fec995 ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box">
                      <div className="ekit-wid-con">
                        <a className="ekit_global_links" href="mailto:admin@flowervalleyschool.org">
                          <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                            <div className="elementskit-box-header">
                              <div className="elementskit-info-box-icon text-center">
                                <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                  <path d="M22.3955 4.71387C22.3953 4.1815 21.9631 3.75 21.4307 3.75H2.57324C2.04102 3.75023 1.6096 4.18163 1.60938 4.71387V19.2861C1.60961 19.8184 2.04102 20.2498 2.57324 20.25H21.4307C21.9631 20.25 22.3953 19.8185 22.3955 19.2861V4.71387ZM23.8955 19.2861C23.8953 20.6469 22.7915 21.75 21.4307 21.75H2.57324C1.21259 21.7498 0.109609 20.6468 0.109375 19.2861V4.71387C0.109604 3.35321 1.21259 2.25023 2.57324 2.25H21.4307C22.7915 2.25 23.8953 3.35307 23.8955 4.71387V19.2861Z" />
                                  <path d="M22.6582 4.57249C22.9733 4.30364 23.4469 4.34138 23.7158 4.65648C23.9843 4.97156 23.9467 5.44436 23.6318 5.71312L13.5859 14.2844L13.5791 14.2903C13.1363 14.6589 12.5782 14.8616 12.0019 14.8616C11.4257 14.8615 10.8675 14.6589 10.4248 14.2903L10.4179 14.2844L0.37301 5.71312C0.0579656 5.44431 0.0203235 4.97158 0.289026 4.65648C0.557836 4.34143 1.03057 4.30379 1.34567 4.57249L11.3847 13.1379C11.5579 13.2822 11.7765 13.3615 12.0019 13.3616C12.2273 13.3616 12.4457 13.2822 12.6191 13.1379L22.6582 4.57249Z" />
                                </svg>
                              </div>
                            </div>
                            <div className="box-body">
                              <p>admin@flowervalleyschool.org</p>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="elementor-element elementor-element-faabd43 ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box">
                  <div className="ekit-wid-con">
                    <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                      <div className="elementskit-box-header">
                        <div className="elementskit-info-box-icon text-center">
                          <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M18.9639 8.57104C18.9638 6.72417 18.2297 4.95316 16.9238 3.64722C15.6177 2.34114 13.8461 1.60718 11.999 1.60718C10.1521 1.60728 8.38116 2.34125 7.0752 3.64722C5.76924 4.95318 5.03527 6.72416 5.03516 8.57104C5.03516 9.4625 5.45346 10.779 6.17188 12.3347C6.87696 13.8616 7.82307 15.5206 8.7793 17.0623C9.734 18.6015 10.6903 20.0108 11.4082 21.0359C11.6296 21.352 11.8304 21.63 11.999 21.865C12.1677 21.63 12.3693 21.3522 12.5908 21.0359C13.3088 20.0108 14.2641 18.6014 15.2188 17.0623C16.1751 15.5205 17.122 13.8617 17.8271 12.3347C18.5456 10.779 18.9639 9.4625 18.9639 8.57104ZM20.4639 8.57104C20.4639 9.81386 19.9175 11.3871 19.1895 12.9636C18.4482 14.5689 17.4663 16.2859 16.4941 17.8533C15.5205 19.4231 14.5478 20.8562 13.8193 21.8962C13.455 22.4165 13.1507 22.8394 12.9375 23.1326C12.831 23.279 12.747 23.3935 12.6895 23.4714L12.6064 23.5837C12.6046 23.5862 12.6026 23.5882 12.6016 23.5896L12.6006 23.5916C12.459 23.7807 12.2353 23.8933 11.999 23.8933C11.763 23.8932 11.541 23.7814 11.3994 23.5925L11.999 23.1433L11.3984 23.5925V23.5916L11.3975 23.5896C11.3964 23.5882 11.3944 23.5862 11.3926 23.5837L11.3096 23.4714C11.252 23.3935 11.1681 23.2791 11.0615 23.1326C10.8483 22.8394 10.5441 22.4165 10.1797 21.8962C9.45125 20.8562 8.47858 19.4231 7.50488 17.8533C6.5327 16.2859 5.55083 14.5689 4.80957 12.9636C4.08156 11.3871 3.53516 9.81386 3.53516 8.57104C3.53527 6.32633 4.42739 4.17393 6.01465 2.58667C7.60192 0.999402 9.75432 0.107282 11.999 0.107178C14.2439 0.107178 16.3969 0.999329 17.9844 2.58667C19.5716 4.17394 20.4638 6.32637 20.4639 8.57104Z" />
                            <path d="M13.8223 8.57129C13.8222 7.56543 13.0069 6.75 12.001 6.75C10.9952 6.75005 10.1798 7.56544 10.1797 8.57129C10.1797 9.57722 10.9952 10.3925 12.001 10.3926C13.007 10.3926 13.8223 9.57723 13.8223 8.57129ZM15.3223 8.57129C15.3223 10.4057 13.8354 11.8926 12.001 11.8926C10.1667 11.8925 8.67969 10.4056 8.67969 8.57129C8.67976 6.73702 10.1668 5.25005 12.001 5.25C13.8353 5.25 15.3222 6.73696 15.3223 8.57129Z" />
                          </svg>
                        </div>
                      </div>
                      <div className="box-body">
                        <h3 className="elementskit-info-box-title">
                          Near Variyav-Ringroad, Variyav, Surat-394520.
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right FAQ Accordion Column */}
        <div className="elementor-element elementor-element-d0cb82c e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-2be68a0 faq-accordion elementor-widget elementor-widget-elementskit-accordion reveal-up">
            <div className="ekit-wid-con">
              <div className="elementskit-accordion accoedion-primary" id="accordion-6b10db48589ba">
                {faqItems.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={item.id}
                      className={`elementskit-card ${isOpen ? 'active' : ''}`.trim()}
                    >
                      <div
                        className="elementskit-card-header"
                        id={`primaryHeading-${idx}-2be68a0`}
                        role="heading"
                        aria-level={3}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(idx)}
                          className={`ekit-accordion--toggler elementskit-btn-link ${
                            isOpen ? '' : 'collapsed'
                          }`.trim()}
                          aria-expanded={isOpen}
                          aria-controls={`Collapse-${item.id}`}
                        >
                          <span className="number" />
                          <span className="ekit-accordion-title">{item.question}</span>
                          <div className="ekit_accordion_icon_group">
                            <div className="ekit_accordion_normal_icon">
                              <svg
                                fill="none"
                                height="24"
                                viewBox="0 0 24 24"
                                width="24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                              >
                                <circle cx="12" cy="12" fill="#125875" r="12" />
                                <path
                                  clipRule="evenodd"
                                  d="M12.6661 16.9601C12.6661 15.3998 14.1468 13.9777 15.7728 13.9777L16.4395 13.9777L16.4395 12.6977L15.7728 12.6977C14.5901 12.6977 13.4808 13.1956 12.6661 13.977L12.6661 6.08008L11.3328 6.08008L11.3328 13.977C10.5181 13.1956 9.40878 12.6977 8.22611 12.6977L7.55945 12.6977L7.55945 13.9777L8.22611 13.9777C9.85211 13.9777 11.3328 15.3998 11.3328 16.9601L11.3328 17.6001L12.6661 17.6001L12.6661 16.9601Z"
                                  fill="white"
                                  fillRule="evenodd"
                                />
                              </svg>
                            </div>
                            <div className="ekit_accordion_active_icon">
                              <svg
                                fill="none"
                                height="24"
                                viewBox="0 0 24 24"
                                width="24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                              >
                                <circle cx="12" cy="12" fill="#FF7350" r="12" />
                                <path
                                  clipRule="evenodd"
                                  d="M12.6661 7.03992C12.6661 8.60024 14.1468 10.0223 15.7728 10.0223L16.4395 10.0223L16.4395 11.3023L15.7728 11.3023C14.5901 11.3023 13.4808 10.8044 12.6661 10.023L12.6661 17.9199L11.3328 17.9199L11.3328 10.023C10.5181 10.8044 9.40878 11.3023 8.22611 11.3023L7.55945 11.3023L7.55945 10.0223L8.22611 10.0223C9.85211 10.0223 11.3328 8.60024 11.3328 7.03992L11.3328 6.39992L12.6661 6.39992L12.6661 7.03992Z"
                                  fill="white"
                                  fillRule="evenodd"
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
                          aria-labelledby={`primaryHeading-${idx}-2be68a0`}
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
  );
}
