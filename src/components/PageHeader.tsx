'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  backgroundImage: string;
  backgroundPosition?: string;
  breadcrumbs: BreadcrumbItem[];
  elementIds?: readonly [string, string, string, string, string];
  variant?: 'elementor' | 'kiddin';
}

const DEFAULT_ELEMENT_IDS: readonly [string, string, string, string, string] = [
  'cf9bfc1',
  '37df153',
  '9c36aec',
  'e667f49',
  '75de681',
];

/**
 * Shared sub-page hero banner with scroll-driven parallax background and breadcrumb trail.
 */
export default function PageHeader({
  title,
  backgroundImage,
  backgroundPosition = '50% 50%',
  breadcrumbs,
  elementIds = DEFAULT_ELEMENT_IDS,
  variant = 'elementor',
}: PageHeaderProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const offset = Math.min(window.scrollY * 0.25, 120);
      bgRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxLayer = (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: '-40px 0 -40px 0',
          backgroundImage: `url("${backgroundImage}")`,
          backgroundPosition,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          willChange: 'transform',
        }}
      />
    </div>
  );

  const breadcrumbItems = (
    <ol className="trail-items">
      {breadcrumbs.map((crumb, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === breadcrumbs.length - 1;
        const itemClass = [
          'trail-item',
          isFirst ? 'trail-begin' : '',
          isLast ? 'trail-end' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <li key={`${crumb.label}-${idx}`} className={itemClass}>
            {crumb.href ? (
              <Link href={crumb.href} rel={isFirst ? 'home' : undefined}>
                <span>{crumb.label}</span>
              </Link>
            ) : (
              <span>
                <span>{crumb.label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );

  if (variant === 'kiddin') {
    return (
      <div className="page-header">
        {parallaxLayer}
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-12">
              <div className="page-header-box">
                <h1 className="text-anime reveal-up">{title}</h1>
                <div
                  role="navigation"
                  aria-label="Breadcrumbs"
                  className="breadcrumb-trail breadcrumbs reveal-up delay-100"
                >
                  {breadcrumbItems}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const [outerId, innerId, colId, headingId, breadcrumbId] = elementIds;

  return (
    <div
      className={`elementor-element elementor-element-${outerId} e-flex e-con-boxed e-con e-parent`}
    >
      <div className="e-con-inner">
        <div
          className={`elementor-element elementor-element-${innerId} e-flex e-con-boxed e-con e-child elementskit-parallax-multi-container`}
        >
          {parallaxLayer}

          <div className="e-con-inner">
            <div
              className={`elementor-element elementor-element-${colId} e-con-full e-flex e-con e-child`}
            >
              <div
                className={`elementor-element elementor-element-${headingId} at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading`}
              >
                <h1 className="elementor-heading-title elementor-size-default reveal-up">
                  {title}
                </h1>
              </div>

              <div
                className={`elementor-element elementor-element-${breadcrumbId} elementor-widget elementor-widget-kiddin-breadcrumb reveal-up delay-100`}
              >
                <div className="elementor-widget-container">
                  <div
                    role="navigation"
                    aria-label="Breadcrumbs"
                    className="breadcrumb-trail breadcrumbs"
                  >
                    {breadcrumbItems}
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
