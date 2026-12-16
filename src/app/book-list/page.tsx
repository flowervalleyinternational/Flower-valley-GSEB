import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { getSchoolUrl } from '@/config/env';
import '../age-criteria/age-criteria.css';

export const metadata: Metadata = {
  title: 'Book List – Flower Valley',
  description:
    'Access grade-wise prescribed Book Lists (Nursery through Grade 8) for Flower Valley International School.',
};

const bookLists = [
  { grade: 'Grade Nursery', file: '/wp-content/uploads/2026/05/Grade-Nursery.pdf' },
  { grade: 'Jr. Kg', file: '/wp-content/uploads/2026/05/Jr-Kg.pdf' },
  { grade: 'Sr. Kg', file: '/wp-content/uploads/2026/05/Sr-Kg.pdf' },
  { grade: 'Grade 1', file: '/wp-content/uploads/2026/05/Grade-1.pdf' },
  { grade: 'Grade 2', file: '/wp-content/uploads/2026/05/Grade-2.pdf' },
  { grade: 'Grade 3', file: '/wp-content/uploads/2026/05/Grade-3.pdf' },
  { grade: 'Grade 4', file: '/wp-content/uploads/2026/05/Grade-4.pdf' },
  { grade: 'Grade 5', file: '/wp-content/uploads/2026/05/Grade-5.pdf' },
  { grade: 'Grade 6', file: '/wp-content/uploads/2026/05/Grade-6.pdf' },
  { grade: 'Grade 7', file: '/wp-content/uploads/2026/05/Grade-7.pdf' },
  { grade: 'Grade 8', file: '/wp-content/uploads/2026/05/Grade-8.pdf' },
];

export default function BookListPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Book List"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/school-timing-fee-structure' },
            { label: 'Book List' },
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
                  Book List (2026–27)
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
              <table className="age-criteria-table">
                <thead>
                  <tr>
                    <th className="age-criteria-cell">
                      <strong>Sr. No.</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Grade / Class</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Prescribed Book List PDF</strong>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bookLists.map((item, idx) => (
                    <tr key={item.grade}>
                      <td className="age-criteria-cell">{idx + 1}</td>
                      <td className="age-criteria-cell">
                        <strong>{item.grade}</strong>
                      </td>
                      <td className="age-criteria-cell">
                        <a
                          href={getSchoolUrl(item.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: '#CE4441',
                            fontWeight: 600,
                            textDecoration: 'underline',
                          }}
                        >
                          View / Download PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
