import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/fvis-at-a-glance' },
  { label: 'Our Programs', href: '/programs' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Admission Form', href: '/admission-form' },
  { label: 'Age Criteria', href: '/age-criteria' },
  { label: 'Mandatory Public Disclosure', href: '/mandatory-public-disclosure' },
];

const academicLinks = [
  { label: 'Pedagogy', href: '/pedagogy' },
  { label: 'Pre-Primary', href: '/pre-primary' },
  { label: 'Primary', href: '/primary' },
  { label: 'Upper Primary', href: '/upper-primary' },
  { label: 'Secondary', href: '/secondary' },
  { label: 'Senior Secondary', href: '/higher-secondary' },
  { label: 'Student Council', href: '/student-council' },
  { label: 'Subjects Offered', href: '/subjects-offered' },
  { label: 'Curriculum', href: '/curriculum' },
  { label: 'Holistic Report Card', href: '/holistic-report-card' },
];

const schoolHours = [
  { label: 'Monday - Saturday:', value: '7:30 AM to 12:30 PM' },
  { label: 'Office Hours:', value: '8:00 AM to 4:00 PM' },
  { label: 'Sunday:', value: 'Closed' },
];

const rulerTicks = [12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92];

export default function Footer() {
  return (
    <footer className="fvis-footer">
      {/* Main Footer Content */}
      <div className="fvis-footer-container">
        {/* Top Frosted Contact & Social Bar matching official site */}
        <div className="fvis-footer-top-bar">
          <div className="fvis-footer-contact-items">
            <a href="tel:+917567663000" className="fvis-footer-contact-item">
              <span className="fvis-footer-contact-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              </span>
              <span>+(91) 75676 63000</span>
            </a>

            <a
              href="mailto:admin@flowervalleyschool.org"
              className="fvis-footer-contact-item"
            >
              <span className="fvis-footer-contact-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <span>admin@flowervalleyschool.org</span>
            </a>

            <a
              href="https://maps.app.goo.gl/XwskedG6Y6kqPdha7"
              target="_blank"
              rel="noopener noreferrer"
              className="fvis-footer-contact-item"
            >
              <span className="fvis-footer-contact-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span>Near Variyav-Ringroad, Variyav, Surat-394520.</span>
            </a>
          </div>

          <div className="fvis-footer-socials">
            <a
              href="https://www.facebook.com/flowervalleyinternationalschool"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Flower Valley International School on Facebook"
              className="fvis-footer-social-btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/flowervalley.international"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Flower Valley International School on Instagram"
              className="fvis-footer-social-btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="fvis-footer-grid">
          {/* Column 1: Brand Identity & Mission */}
          <div className="fvis-footer-brand">
            <Link href="/" className="fvis-footer-logo-link">
              <Image
                src="/images/Flower-velly-logo-white.png"
                alt="Flower Valley International School"
                width={290}
                height={64}
                style={{ height: '56px', width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p className="fvis-footer-desc">
              Our school community is committed to shaping the future by
              inspiring young minds. As a center for academic excellence and
              character development, we focus on nurturing well-rounded
              individuals who are prepared for the challenges of tomorrow.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="fvis-footer-col">
            <h3 className="fvis-footer-heading">Quick Links</h3>
            <ul className="fvis-footer-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="fvis-footer-link">
                    <span className="fvis-footer-dot" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academics */}
          <div className="fvis-footer-col fvis-footer-col-bordered">
            <h3 className="fvis-footer-heading">Academics</h3>
            <ul className="fvis-footer-list">
              {academicLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="fvis-footer-link">
                    <span className="fvis-footer-dot" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: School Hours */}
          <div className="fvis-footer-col fvis-footer-col-bordered">
            <h3 className="fvis-footer-heading">School Hours</h3>
            <div className="fvis-footer-hours">
              {schoolHours.map((row) => (
                <div key={row.label} className="fvis-footer-hours-row">
                  <span className="fvis-footer-hours-label">{row.label}</span>
                  <span className="fvis-footer-hours-value">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="fvis-footer-bottom">
        <div className="fvis-footer-container">
          <p className="fvis-footer-copyright">
            Copyright © 2026 Flower Valley International School All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Decorative Bottom-Left Stationery Illustration */}
      <div className="fvis-footer-decor" aria-hidden="true">
        <svg
          width="116"
          height="116"
          viewBox="0 0 116 116"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Green Ruler */}
          <g transform="rotate(28 18 52)">
            <rect x="6" y="4" width="24" height="106" rx="2" fill="#47B81D" />
            <rect x="6" y="4" width="6" height="106" fill="#63CF38" />
            {rulerTicks.map((y) => (
              <line
                key={y}
                x1="22"
                y1={y}
                x2={y % 16 === 4 ? '30' : '26'}
                y2={y}
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Blue Pencil */}
          <g transform="rotate(38 42 54)">
            <rect x="35" y="24" width="9" height="82" rx="1" fill="#2F6FED" />
            <polygon points="35,24 44,24 39.5,12" fill="#F2C89B" />
            <polygon points="38,16 41,16 39.5,12" fill="#1E40AF" />
          </g>

          {/* Yellow / Orange Pen */}
          <g transform="rotate(48 56 62)">
            <rect x="52" y="34" width="8" height="76" rx="1" fill="#F59E0B" />
            <polygon points="52,34 60,34 56,22" fill="#FDE68A" />
            <polygon points="54.5,26 57.5,26 56,22" fill="#B45309" />
          </g>

          {/* White Artist Paint Palette */}
          <path
            d="M0 78 C22 68, 52 72, 64 88 C74 102, 70 116, 48 116 L0 116 Z"
            fill="#F8FAFC"
          />
          <circle cx="16" cy="86" r="5.5" fill="#EF4444" />
          <circle cx="33" cy="84" r="5.5" fill="#F59E0B" />
          <circle cx="48" cy="92" r="5.5" fill="#3B82F6" />
          <circle cx="38" cy="107" r="5.5" fill="#10B981" />
          <circle cx="15" cy="104" r="5" fill="#0D1320" />
        </svg>
      </div>
    </footer>
  );
}
