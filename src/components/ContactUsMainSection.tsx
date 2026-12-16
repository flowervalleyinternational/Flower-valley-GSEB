'use client';

import { useState, FormEvent } from 'react';
import axios from 'axios';
import { env } from '@/config/env';

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
}

interface FieldErrors {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
}

const initialFormState: FormState = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  message: '',
};

export default function ContactUsMainSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'init' | 'submitting' | 'sent' | 'failed'>('init');
  const [feedback, setFeedback] = useState<string>('');

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!form.firstName.trim()) {
      nextErrors.firstName = 'Please fill out this field.';
    }
    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Please fill out this field.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please fill out this field.';
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please fill out this field.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('failed');
      setFeedback('One or more fields have an error. Please check and try again.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await axios.post(`${env.apiUrl}/api/contact`, {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });

      if (response.data?.success) {
        setStatus('sent');
        setFeedback(
          response.data.message ||
            'Thank you for your message. It has been sent.'
        );
        setForm(initialFormState);
      } else {
        setStatus('failed');
        setFeedback(
          response.data?.message ||
            'There was an error trying to send your message. Please try again later.'
        );
      }
    } catch (err) {
      let errorMsg =
        'Unable to send your message right now. Please try again later or call us directly.';
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        errorMsg = err.response.data.message;
      }
      setStatus('failed');
      setFeedback(errorMsg);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="elementor-element elementor-element-d4f4751 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        {/* Left Column: Contact Details & Social Media */}
        <div className="elementor-element elementor-element-db47855 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-1d4fa81 section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
            <h3 className="elementor-heading-title elementor-size-default">
              Contact Us
            </h3>
          </div>

          <div className="elementor-element elementor-element-0220eda at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
            <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
              Get in touch with our caring team today
            </h2>
          </div>

          <div className="elementor-element elementor-element-52c622d elementor-widget elementor-widget-text-editor reveal-up delay-150">
            <p>
              We’re here to listen, guide, and support your child’s learning
              journey. Reach out to our friendly team for any questions,
              admissions details, or assistance you need.
            </p>
          </div>

          {/* 2x2 Contact Info Cards */}
          <div className="elementor-element elementor-element-ffa58ec e-con-full e-flex e-con e-child">
            {/* Phone */}
            <div className="elementor-element elementor-element-5de2ac7 contact-info-card contact-info-card--link elementor-widget elementor-widget-elementskit-icon-box reveal-up">
              <div className="ekit-wid-con">
                <a href="tel:+917567663000" className="ekit_global_links">
                  <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                    <div className="elementskit-box-header">
                      <div className="elementskit-info-box-icon text-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M5.9707 4.16895C5.97069 3.99947 5.90395 3.8367 5.78516 3.71582L3.75684 1.6875L3.65723 1.60742C3.55112 1.538 3.42647 1.50005 3.29785 1.5C3.12614 1.5 2.96068 1.56746 2.83789 1.6875L2.375 2.16113L2.36817 2.16797C1.89115 2.63877 1.59086 3.25958 1.51758 3.92578C1.44474 4.58817 1.60109 5.25518 1.95996 5.81641L2.37598 6.41504C4.49072 9.37682 7.11971 11.9378 10.1396 13.9756C10.7012 14.3352 11.3692 14.4918 12.0322 14.4189C12.6985 14.3456 13.3193 14.0445 13.79 13.5674L13.7959 13.5615L14.2705 13.0967C14.3901 12.9739 14.458 12.8099 14.458 12.6387C14.458 12.4699 14.3926 12.3077 14.2764 12.1855L12.2295 10.1602C12.1088 10.0425 11.9468 9.97567 11.7783 9.97559C11.6089 9.97559 11.4461 10.0425 11.3252 10.1611L11.3242 10.1621C11.0146 10.4648 10.598 10.6348 10.165 10.6348C9.7321 10.6346 9.31632 10.4647 9.00684 10.1621L5.78906 6.94434C5.63596 6.79274 5.51388 6.61187 5.43067 6.41309C5.34696 6.21307 5.30371 5.99808 5.30371 5.78125C5.30375 5.56461 5.34706 5.35025 5.43067 5.15039C5.5133 4.95295 5.6335 4.77305 5.78516 4.62207C5.90397 4.50118 5.9707 4.33846 5.9707 4.16895ZM6.9707 4.16895C6.9707 4.60065 6.80164 5.01533 6.49902 5.32324L6.49317 5.3291C6.43326 5.38819 6.38504 5.45848 6.35254 5.53613C6.32009 5.61373 6.30375 5.69714 6.30371 5.78125C6.30371 5.86552 6.32001 5.94962 6.35254 6.02734C6.36882 6.06622 6.38958 6.10296 6.41309 6.1377L6.49317 6.23438L9.70606 9.44727L9.80567 9.52734C9.91174 9.59674 10.0365 9.63468 10.165 9.63477C10.3366 9.63477 10.5022 9.56733 10.625 9.44727C10.9328 9.14527 11.3471 8.97559 11.7783 8.97559C12.1559 8.97566 12.5202 9.10582 12.8115 9.34082L12.9316 9.44824L12.9336 9.44922L14.9795 11.4746L14.9854 11.4805C15.2879 11.79 15.458 12.2056 15.458 12.6387C15.458 13.0717 15.2879 13.4873 14.9854 13.7969L14.9775 13.8057L14.9766 13.8047L14.501 14.2695C13.8689 14.9101 13.0362 15.3146 12.1416 15.4131C11.247 15.5114 10.3452 15.2985 9.58887 14.8105L9.58008 14.8047C6.25306 12.5597 3.38543 9.69917 1.13184 6.37793L1.12598 6.36914C0.638142 5.61286 0.42505 4.71099 0.523439 3.81641C0.621845 2.92176 1.02538 2.08824 1.66602 1.45605L2.13086 0.980469L2.13867 0.97168C2.44831 0.668964 2.86483 0.5 3.29785 0.5C3.73078 0.500066 4.14648 0.669999 4.45606 0.972656L6.49902 3.01465C6.80162 3.32254 6.97069 3.73727 6.9707 4.16895Z" />
                        </svg>
                      </div>
                    </div>
                    <div className="box-body">
                      <h3 className="elementskit-info-box-title">Contact Us</h3>
                      <p>+(91) 75676 63000</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="elementor-element elementor-element-fcbc2d6 contact-info-card contact-info-card--link elementor-widget elementor-widget-elementskit-icon-box reveal-up delay-100">
              <div className="ekit-wid-con">
                <a
                  href="mailto:admin@flowervalleyschool.org"
                  className="ekit_global_links"
                >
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
                          <path d="M22.3955 4.71387C22.3953 4.1815 21.9631 3.75 21.4307 3.75H2.57324C2.04102 3.75023 1.6096 4.18163 1.60938 4.71387V19.2861C1.60961 19.8184 2.04102 20.2498 2.57324 20.25H21.4307C21.9631 20.25 22.3953 19.8185 22.3955 19.2861V4.71387ZM23.8955 19.2861C23.8953 20.6469 22.7915 21.75 21.4307 21.75H2.57324C1.21259 21.7498 0.109609 20.6468 0.109375 19.2861V4.71387C0.109604 3.35321 1.21259 2.25023 2.57324 2.25H21.4307C22.7915 2.25 23.8953 3.35307 23.8955 4.71387V19.2861Z" />
                          <path d="M22.6582 4.57249C22.9733 4.30364 23.4469 4.34138 23.7158 4.65648C23.9843 4.97156 23.9467 5.44436 23.6318 5.71312L13.5859 14.2844L13.5791 14.2903C13.1363 14.6589 12.5782 14.8616 12.0019 14.8616C11.4257 14.8615 10.8675 14.6589 10.4248 14.2903L10.4179 14.2844L0.37301 5.71312C0.0579656 5.44431 0.0203235 4.97158 0.289026 4.65648C0.557836 4.34143 1.03057 4.30379 1.34567 4.57249L11.3847 13.1379C11.5579 13.2822 11.7765 13.3615 12.0019 13.3616C12.2273 13.3616 12.4457 13.2822 12.6191 13.1379L22.6582 4.57249Z" />
                        </svg>
                      </div>
                    </div>
                    <div className="box-body">
                      <h3 className="elementskit-info-box-title">
                        Email Address
                      </h3>
                      <p>admin@flowervalleyschool.org</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="elementor-element elementor-element-839a4e0 contact-info-card elementor-widget elementor-widget-elementskit-icon-box reveal-up delay-200">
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
                        <path d="M18.9639 8.57104C18.9638 6.72417 18.2297 4.95316 16.9238 3.64722C15.6177 2.34114 13.8461 1.60718 11.999 1.60718C10.1521 1.60728 8.38116 2.34125 7.0752 3.64722C5.76924 4.95318 5.03527 6.72416 5.03516 8.57104C5.03516 9.4625 5.45346 10.779 6.17188 12.3347C6.87696 13.8616 7.82307 15.5206 8.7793 17.0623C9.734 18.6015 10.6903 20.0108 11.4082 21.0359C11.6296 21.352 11.8304 21.63 11.999 21.865C12.1677 21.63 12.3693 21.3522 12.5908 21.0359C13.3088 20.0108 14.2641 18.6014 15.2188 17.0623C16.1751 15.5205 17.122 13.8617 17.8271 12.3347C18.5456 10.779 18.9639 9.4625 18.9639 8.57104ZM20.4639 8.57104C20.4639 9.81386 19.9175 11.3871 19.1895 12.9636C18.4482 14.5689 17.4663 16.2859 16.4941 17.8533C15.5205 19.4231 14.5478 20.8562 13.8193 21.8962C13.455 22.4165 13.1507 22.8394 12.9375 23.1326C12.831 23.279 12.747 23.3935 12.6895 23.4714L12.6064 23.5837C12.6046 23.5862 12.6026 23.5882 12.6016 23.5896L12.6006 23.5916C12.459 23.7807 12.2353 23.8933 11.999 23.8933C11.763 23.8932 11.541 23.7814 11.3994 23.5925L11.999 23.1433L11.3984 23.5925V23.5916L11.3975 23.5896C11.3964 23.5882 11.3944 23.5862 11.3926 23.5837L11.3096 23.4714C11.252 23.3935 11.1681 23.2791 11.0615 23.1326C10.8483 22.8394 10.5441 22.4165 10.1797 21.8962C9.45125 20.8562 8.47858 19.4231 7.50488 17.8533C6.5327 16.2859 5.55083 14.5689 4.80957 12.9636C4.08156 11.3871 3.53516 9.81386 3.53516 8.57104C3.53527 6.32633 4.42739 4.17393 6.01465 2.58667C7.60192 0.999402 9.75432 0.107282 11.999 0.107178C14.2439 0.107178 16.3969 0.999329 17.9844 2.58667C19.5716 4.17394 20.4638 6.32637 20.4639 8.57104Z" />
                        <path d="M13.8223 8.57129C13.8222 7.56543 13.0069 6.75 12.001 6.75C10.9952 6.75005 10.1798 7.56544 10.1797 8.57129C10.1797 9.57722 10.9952 10.3925 12.001 10.3926C13.007 10.3926 13.8223 9.57723 13.8223 8.57129ZM15.3223 8.57129C15.3223 10.4057 13.8354 11.8926 12.001 11.8926C10.1667 11.8925 8.67969 10.4056 8.67969 8.57129C8.67976 6.73702 10.1668 5.25005 12.001 5.25C13.8353 5.25 15.3222 6.73696 15.3223 8.57129Z" />
                      </svg>
                    </div>
                  </div>
                  <div className="box-body">
                    <h3 className="elementskit-info-box-title">Our Locations</h3>
                    <p>
                      Flower Valley International School, Makhaniya Faliyu, Near
                      Variyav-Ringroad, Variyav, Surat-394520.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="elementor-element elementor-element-3b1df22 contact-info-card elementor-widget elementor-widget-elementskit-icon-box reveal-up delay-300">
              <div className="ekit-wid-con">
                <div className="elementskit-infobox text-left icon-lef-right-aligin media">
                  <div className="elementskit-box-header">
                    <div className="elementskit-info-box-icon text-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M10 20C15.5133 20 20 15.5133 20 10C20 4.48668 15.5134 0 10 0C4.48662 0 0 4.48668 0 10C0 15.5133 4.48668 20 10 20ZM10 1.33331C14.78 1.33331 18.6667 5.21996 18.6667 10C18.6667 14.78 14.78 18.6667 10 18.6667C5.21996 18.6667 1.33331 14.78 1.33331 10C1.33331 5.21996 5.22002 1.33331 10 1.33331Z" />
                        <path d="M12.9154 13.1867C13.0387 13.2866 13.1853 13.3333 13.332 13.3333C13.5287 13.3333 13.722 13.2467 13.852 13.0833C14.082 12.7967 14.0353 12.3767 13.7487 12.1467L10.6653 9.67999V4.66666C10.6653 4.29998 10.3654 4 9.99869 4C9.63202 4 9.33203 4.29998 9.33203 4.66666V10C9.33203 10.2034 9.42538 10.3933 9.58203 10.52L12.9154 13.1867Z" />
                      </svg>
                    </div>
                  </div>
                  <div className="box-body">
                    <h3 className="elementskit-info-box-title">Opening Hours</h3>
                    <p>Mon-Fri from 8am to 5pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Row */}
          <div className="elementor-element elementor-element-f623154 e-con-full e-flex e-con e-child reveal-up">
            <div className="elementor-element elementor-element-8d48710 elementor-widget elementor-widget-heading">
              <h3 className="elementor-heading-title elementor-size-default">
                Follow The Social Media:
              </h3>
            </div>
            <div className="elementor-element elementor-element-a9b8e7a elementor-widget elementor-widget-elementskit-social-media">
              <div className="elementor-widget-container">
                <div className="ekit-wid-con">
                  <ul className="ekit_social_media">
                    <li className="elementor-repeater-item-e799b78">
                      <a
                        href="https://www.facebook.com/flowervalleyinternationalschool"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="facebook"
                      >
                        <svg
                          className="ekit-svg-icon icon-facebook"
                          viewBox="0 0 32 32"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path d="M23.999 0.407l-4.15-0.007c-4.662 0-7.675 3.091-7.675 7.875v3.631h-4.172c-0.361 0-0.652 0.292-0.652 0.653v5.261c0 0.361 0.292 0.652 0.652 0.652h4.172v13.275c0 0.361 0.292 0.653 0.652 0.653h5.444c0.361 0 0.652-0.292 0.652-0.652v-13.275h4.878c0.361 0 0.652-0.292 0.652-0.652l0.002-5.261c0-0.173-0.069-0.339-0.191-0.461s-0.289-0.191-0.462-0.191h-4.88v-3.078c0-1.479 0.353-2.23 2.28-2.23l2.795-0.001c0.36 0 0.652-0.292 0.652-0.652v-4.885c0-0.36-0.292-0.652-0.651-0.652z" />
                        </svg>
                      </a>
                    </li>
                    <li className="elementor-repeater-item-23debd6">
                      <a
                        href="https://www.instagram.com/flowervalley.international"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="instagram"
                      >
                        <svg
                          viewBox="0 0 448 512"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="elementor-element elementor-element-db61a9a e-con-full e-flex e-con e-child reveal-up delay-100">
          <div className="elementor-element elementor-element-4ff5d08 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-3075cc7 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default">
                Send your message here
              </h2>
            </div>

            <div className="elementor-element elementor-element-be41f32 elementor-widget elementor-widget-elementskit-contact-form7">
              <div className="ekit-wid-con">
                <div className="ekit-form">
                  <div className="wpcf7" id="wpcf7-f355-p1006-o1">
                    <form
                      onSubmit={handleSubmit}
                      className={`wpcf7-form ${status}`}
                      aria-label="Contact form"
                      noValidate
                    >
                      <div className="row">
                        <div className="form-group col-md-6 mb-4">
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="first-name"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control"
                              id="name"
                              aria-required="true"
                              aria-invalid={Boolean(errors.firstName)}
                              placeholder="First name"
                              type="text"
                              name="first-name"
                              value={form.firstName}
                              onChange={(e) =>
                                handleChange('firstName', e.target.value)
                              }
                            />
                            {errors.firstName && (
                              <span className="wpcf7-not-valid-tip" role="alert">
                                {errors.firstName}
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="form-group col-md-6 mb-4">
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="last-name"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control"
                              id="last-name"
                              aria-required="true"
                              aria-invalid={Boolean(errors.lastName)}
                              placeholder="Last name"
                              type="text"
                              name="last-name"
                              value={form.lastName}
                              onChange={(e) =>
                                handleChange('lastName', e.target.value)
                              }
                            />
                            {errors.lastName && (
                              <span className="wpcf7-not-valid-tip" role="alert">
                                {errors.lastName}
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="form-group col-md-6 mb-4">
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="phone"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control"
                              id="phone"
                              aria-required="true"
                              aria-invalid={Boolean(errors.phone)}
                              placeholder="Phone no."
                              type="text"
                              name="phone"
                              value={form.phone}
                              onChange={(e) =>
                                handleChange('phone', e.target.value)
                              }
                            />
                            {errors.phone && (
                              <span className="wpcf7-not-valid-tip" role="alert">
                                {errors.phone}
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="form-group col-md-6 mb-4">
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="email"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email form-control"
                              id="email"
                              aria-required="true"
                              aria-invalid={Boolean(errors.email)}
                              placeholder="Email Address"
                              type="email"
                              name="email"
                              value={form.email}
                              onChange={(e) =>
                                handleChange('email', e.target.value)
                              }
                            />
                            {errors.email && (
                              <span className="wpcf7-not-valid-tip" role="alert">
                                {errors.email}
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="form-group col-md-12 mb-4">
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="message"
                          >
                            <textarea
                              cols={40}
                              rows={10}
                              maxLength={2000}
                              className="wpcf7-form-control wpcf7-textarea form-control"
                              id="msg"
                              aria-invalid="false"
                              placeholder="message..."
                              name="message"
                              value={form.message}
                              onChange={(e) =>
                                handleChange('message', e.target.value)
                              }
                            />
                          </span>
                        </div>

                        <div className="col-md-12 form-btn">
                          <button
                            className="wpcf7-form-control wpcf7-submit btn-default"
                            id="msgSubmit"
                            type="submit"
                            disabled={status === 'submitting'}
                          >
                            {status === 'submitting'
                              ? 'Sending...'
                              : 'Send Message'}
                          </button>
                        </div>
                      </div>

                      {feedback && (
                        <div className="wpcf7-response-output" role="status">
                          {feedback}
                        </div>
                      )}
                    </form>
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
