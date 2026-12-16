import { env } from '@/config/env';

const ANNUAL_PLANNER_PDF_URL = env.annualPlannerPdfUrl;

export default function AnnualCalendarContentSection() {
  return (
    <>
      <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner">
          <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
              <h3 className="elementor-heading-title elementor-size-default">
                Our {'\u00A0'}Admissions
              </h3>
            </div>

            <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                Annual Calendar
              </h2>
            </div>
          </div>

          <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
            <div style={{ textAlign: 'center' }}>
              <iframe
                title="Annual Planner 2026-27 Flower Valley"
                style={{ border: 'none' }}
                src={ANNUAL_PLANNER_PDF_URL}
                width="100%"
                height="1080px"
              />
              <a
                style={{
                  display: 'inline-block',
                  marginTop: '10px',
                  padding: '10px 20px',
                  background: '#0073aa',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '5px',
                }}
                href={ANNUAL_PLANNER_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner" />
      </div>
    </>
  );
}
