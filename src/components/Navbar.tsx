'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About FVIS',
    href: '/fvis-at-a-glance',
    children: [
      { label: 'FVIS @ a glance', href: '/fvis-at-a-glance' },
      { label: 'Founders Desk', href: '/founders-desk' },
      { label: 'Managing Director’s Desk', href: '/managing-directors-desk' },
      { label: 'Principal’s Desk', href: '/principals-desk' },
      { label: 'Mandatory Public Disclosure', href: '/mandatory-public-disclosure' },
    ],
  },
  {
    label: 'Academics',
    href: '/programs',
    children: [
      { label: 'Our Programs', href: '/programs' },
      { label: 'Pre-Primary', href: '/pre-primary' },
      { label: 'Primary', href: '/primary' },
      { label: 'Upper Primary', href: '/upper-primary' },
      { label: 'Secondary', href: '/secondary' },
      { label: 'Senior Secondary', href: '/higher-secondary' },
      { label: 'Pedagogy & 4Cs', href: '/pedagogy' },
      { label: 'Holistic Report Card', href: '/holistic-report-card' },
      { label: 'Curriculum', href: '/curriculum' },
      { label: 'Subjects Offered', href: '/subjects-offered' },
    ],
  },
  {
    label: 'Infrastructure',
    href: '/computer-lab',
    children: [
      { label: 'Computer Lab', href: '/computer-lab' },
      { label: 'Library', href: '/library' },
      { label: 'Play Area', href: '/play-area' },
      { label: 'Jazz Room – Music', href: '/jazz-room-music' },
      { label: 'Picasso Room Art', href: '/picasso-room-art' },
      { label: 'Rock ‘N’ Roll Dance Room', href: '/rock-n-roll-dance-room' },
      { label: 'Play Ground', href: '/play-ground' },
      { label: 'Skating Room', href: '/skating-room' },
      { label: 'Karate Room', href: '/karate-room' },
      { label: 'Research Room', href: '/research-room' },
    ],
  },
  {
    label: 'Co-Curricular Activities',
    href: '/student-council',
    children: [
      { label: 'Student Council', href: '/student-council' },
      { label: 'Indoor Activities', href: '/indoor-activities' },
      { label: 'Outdoor Activities', href: '/outdoor-activities' },
    ],
  },
  {
    label: 'Admissions',
    href: '/age-criteria',
    children: [
      { label: 'Age Criteria', href: '/age-criteria' },
      { label: 'Online Inquiry', href: '/#contact' },
    ],
  },
  {
    label: 'Resources',
    href: '/school-timing-fee-structure',
    children: [
      { label: 'School Timing/ Fee Structure', href: '/school-timing-fee-structure' },
      { label: 'Annual Calendar', href: '/annual-calendar' },
      { label: 'Holiday List', href: '/holiday-list' },
      { label: 'Syllabus', href: '/syllabus' },
      { label: 'Exam Schedule', href: '/exam-schedule' },
      { label: 'Book List', href: '/book-list' },
      { label: 'Annual Report', href: '/annual-report' },
      { label: 'Transfer Certificate', href: '/tc-issued' },
      { label: 'Circular', href: '/circular' },
    ],
  },
  {
    label: 'Media',
    href: '/image-gallery',
    children: [
      { label: 'Image Gallery', href: '/image-gallery' },
      { label: 'Video Gallery', href: '/video-gallery' },
      { label: 'Press Release', href: '/press-release' },
    ],
  },
  { label: 'Career', href: '/contact-us' },
  { label: 'Contact Us', href: '/contact-us' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const isAboutRoute =
    pathname === '/fvis-at-a-glance' ||
    pathname === '/founders-desk' ||
    pathname === '/managing-directors-desk' ||
    pathname === '/principals-desk' ||
    pathname === '/mandatory-public-disclosure';
  const isCoCurricularRoute =
    pathname === '/student-council' ||
    pathname === '/indoor-activities' ||
    pathname === '/outdoor-activities';
  const isAcademicsRoute =
    pathname === '/programs' ||
    pathname === '/pre-primary' ||
    pathname === '/primary' ||
    pathname === '/upper-primary' ||
    pathname === '/secondary' ||
    pathname === '/higher-secondary' ||
    pathname === '/pedagogy' ||
    pathname === '/holistic-report-card' ||
    pathname === '/curriculum' ||
    pathname === '/subjects-offered';
  const isInfrastructureRoute =
    pathname === '/computer-lab' ||
    pathname === '/library' ||
    pathname === '/play-area' ||
    pathname === '/jazz-room-music' ||
    pathname === '/picasso-room-art' ||
    pathname === '/rock-n-roll-dance-room' ||
    pathname === '/play-ground' ||
    pathname === '/skating-room' ||
    pathname === '/karate-room' ||
    pathname === '/research-room';
  const isAdmissionsRoute =
    pathname === '/age-criteria' ||
    pathname === '/age-criterea' ||
    pathname === '/admission-form';
  const isResourcesRoute =
    pathname === '/school-timing-fee-structure' ||
    pathname === '/annual-calendar' ||
    pathname === '/holiday-list' ||
    pathname === '/holiday-list-24-25' ||
    pathname === '/syllabus' ||
    pathname === '/exam-schedule' ||
    pathname === '/book-list' ||
    pathname === '/annual-report' ||
    pathname === '/tc-issued' ||
    pathname === '/circular';
  const isMediaRoute =
    pathname === '/image-gallery' ||
    pathname === '/video-gallery' ||
    pathname === '/press-release';
  const isContactRoute = pathname === '/contact-us';
  const resolvedActiveItem = isAboutRoute
    ? 'About FVIS'
    : isCoCurricularRoute
    ? 'Co-Curricular Activities'
    : isAcademicsRoute
    ? 'Academics'
    : isInfrastructureRoute
    ? 'Infrastructure'
    : isAdmissionsRoute
    ? 'Admissions'
    : isResourcesRoute
    ? 'Resources'
    : isMediaRoute
    ? 'Media'
    : isContactRoute
    ? 'Contact Us'
    : 'Home';
  const [activeItem, setActiveItem] = useState<string>(resolvedActiveItem);

  useEffect(() => {
    setActiveItem(resolvedActiveItem);
  }, [resolvedActiveItem]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fvis-floating-header-wrap">
        <div
          className={`fvis-glass-navbar ${scrolled ? 'is-scrolled' : ''}`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setActiveItem('Home')}
            className="fvis-navbar-logo-link"
          >
            <Image
              src="/images/img_1_default-logo.png"
              alt="Flower Valley International School"
              width={260}
              height={46}
              priority
              className="fvis-navbar-logo"
              style={{
                width: 'auto',
                height: '44px',
                objectFit: 'contain',
              }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="fvis-desktop-nav"
          >
            {navItems.map((item) => {
              const isActive = activeItem === item.label;
              return (
                <div
                  key={item.label}
                  className="fvis-nav-item-wrap"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveItem(item.label)}
                    className={`fvis-nav-link ${isActive ? 'is-active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <svg
                        width="11"
                        height="7"
                        viewBox="0 0 11 7"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="fvis-nav-chevron"
                        style={{
                          transform:
                            openDropdown === item.label
                              ? 'rotate(180deg)'
                              : 'rotate(0deg)',
                        }}
                      >
                        <path
                          d="M1 1.25L5.5 5.75L10 1.25"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.children && openDropdown === item.label && (
                    <div className="fvis-dropdown-bridge">
                      <div className="fvis-dropdown-menu">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => {
                              setActiveItem(item.label);
                              setOpenDropdown(null);
                            }}
                            className="fvis-dropdown-item"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="fvis-mobile-toggle"
          >
            <span
              style={{
                display: 'block',
                width: '100%',
                height: '2px',
                backgroundColor: '#FFFFFF',
                borderRadius: '2px',
                transition: 'all 0.3s',
                transform: mobileOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
              }}
            />
            <span
              style={{
                display: 'block',
                width: '100%',
                height: '2px',
                backgroundColor: '#FFFFFF',
                borderRadius: '2px',
                transition: 'all 0.3s',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: 'block',
                width: '100%',
                height: '2px',
                backgroundColor: '#FFFFFF',
                borderRadius: '2px',
                transition: 'all 0.3s',
                transform: mobileOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          className="fvis-mobile-backdrop"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fvis-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navItems.map((item) => {
                const isActive = activeItem === item.label;
                return (
                  <div key={item.label} style={{ borderBottom: '1px solid #F2F4F7' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 0',
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActiveItem(item.label);
                          setMobileOpen(false);
                        }}
                        style={{
                          fontSize: '1rem',
                          fontWeight: 600,
                          color: isActive ? '#CE4441' : '#101828',
                          textDecoration: 'none',
                        }}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === item.label ? null : item.label
                            )
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          style={{
                            padding: '6px 12px',
                            color: '#667085',
                            fontSize: '1.2rem',
                          }}
                        >
                          {openDropdown === item.label ? '−' : '+'}
                        </button>
                      )}
                    </div>
                    {item.children && openDropdown === item.label && (
                      <div
                        style={{
                          paddingLeft: '16px',
                          paddingBottom: '12px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                        }}
                      >
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => {
                              setActiveItem(item.label);
                              setMobileOpen(false);
                            }}
                            style={{
                              fontSize: '0.9rem',
                              color: '#4E535E',
                              textDecoration: 'none',
                            }}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
