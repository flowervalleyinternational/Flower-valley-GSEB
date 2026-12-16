import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import '../age-criteria/age-criteria.css';

export const metadata: Metadata = {
  title: 'Syllabus – Flower Valley',
  description:
    'Explore academic syllabus structure, curriculum resources, age criteria, and grade-wise book lists at Flower Valley International School.',
};

const syllabusStages = [
  {
    stage: 'Pre-Primary (Nursery, Jr. K.G., Sr. K.G.)',
    focus: 'Foundational Literacy, Numeracy, Rhymes, General Awareness, Art & Motor Skills',
    programHref: '/pre-primary',
  },
  {
    stage: 'Primary (Grades 1 – 5)',
    focus: 'English, Mathematics, Environmental Science, Hindi / Languages, Computer & Co-Curriculars',
    programHref: '/primary',
  },
  {
    stage: 'Upper Primary (Grades 6 – 8)',
    focus: 'English, Mathematics, Science, Social Science, Languages, Research & Practical Projects',
    programHref: '/upper-primary',
  },
  {
    stage: 'Secondary & Senior Secondary (Grades 9 – 12)',
    focus: 'Board-aligned Core & Elective Subjects, Laboratory Practicals, Holistic Assessment',
    programHref: '/secondary',
  },
];

export default function SyllabusPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Syllabus"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/school-timing-fee-structure' },
            { label: 'Syllabus' },
          ]}
        />

        <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
                <h3 className="elementor-heading-title elementor-size-default">
                  Our {'\u00A0'}Academics
                </h3>
              </div>

              <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                  Academic Syllabus &amp; Learning Stages
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
              <table className="age-criteria-table">
                <thead>
                  <tr>
                    <th className="age-criteria-cell">
                      <strong>Stage</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Key Learning Areas</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Details</strong>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {syllabusStages.map((item) => (
                    <tr key={item.stage}>
                      <td className="age-criteria-cell">
                        <strong>{item.stage}</strong>
                      </td>
                      <td className="age-criteria-cell">{item.focus}</td>
                      <td className="age-criteria-cell">
                        <Link
                          href={item.programHref}
                          style={{ color: '#CE4441', fontWeight: 600, textDecoration: 'underline' }}
                        >
                          Explore Programme
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                style={{
                  marginTop: '24px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  justifyContent: 'center',
                }}
              >
                <Link
                  href="/book-list"
                  style={{
                    padding: '10px 20px',
                    background: '#125875',
                    color: '#fff',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  View Prescribed Book List
                </Link>
                <Link
                  href="/curriculum"
                  style={{
                    padding: '10px 20px',
                    background: '#CE4441',
                    color: '#fff',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  View Curriculum
                </Link>
                <Link
                  href="/subjects-offered"
                  style={{
                    padding: '10px 20px',
                    background: '#101828',
                    color: '#fff',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Subjects Offered
                </Link>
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
