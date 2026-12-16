import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { getSchoolUrl } from '@/config/env';
import '../age-criteria/age-criteria.css';

export const metadata: Metadata = {
  title: 'Holiday List – Flower Valley',
  description:
    'View and download the official Holiday List for Flower Valley International School.',
};

const HOLIDAY_LIST_PDF_URL = getSchoolUrl('/wp-content/uploads/2026/04/Holiday-List.pdf');

export default function HolidayListPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Holiday List"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/school-timing-fee-structure' },
            { label: 'Holiday List' },
          ]}
        />

        <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
                <h3 className="elementor-heading-title elementor-size-default">
                  Our {'\u00A0'}Resources
                </h3>
              </div>

              <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                  Holiday List
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
              <div style={{ textAlign: 'center' }}>
                <iframe
                  title="Holiday List Flower Valley International School"
                  style={{ border: 'none' }}
                  src={HOLIDAY_LIST_PDF_URL}
                  width="100%"
                  height="960px"
                />
                <a
                  style={{
                    display: 'inline-block',
                    marginTop: '14px',
                    padding: '10px 22px',
                    background: '#125875',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: 600,
                  }}
                  href={HOLIDAY_LIST_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Holiday List PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
          <div className="e-con-inner" />
        </div>
      </div>
    </main>
  );
}
