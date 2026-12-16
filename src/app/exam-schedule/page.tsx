import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import '../age-criteria/age-criteria.css';

export const metadata: Metadata = {
  title: 'Exam Schedule – Flower Valley',
  description:
    'View the Pre-Primary Assessment Test Timetable and Exam Schedule at Flower Valley International School.',
};

const examRows = [
  { date: '24.08.26', nursery: 'English', jrKg: 'English', srKg: 'English' },
  { date: '25.08.26', nursery: 'Maths', jrKg: 'Maths', srKg: 'Maths' },
  { date: '26.08.26', nursery: 'G.K', jrKg: 'G.K', srKg: 'G.K' },
  { date: '27.08.26', nursery: 'Hindi oral/ Rhymes', jrKg: 'Hindi/ Rhymes', srKg: 'Hindi/ Rhymes' },
];

export default function ExamSchedulePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Exam Schedule"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/school-timing-fee-structure' },
            { label: 'Exam Schedule' },
          ]}
        />

        <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
                <h3 className="elementor-heading-title elementor-size-default">
                  Exam schedule
                </h3>
              </div>

              <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                  Pre Primary Assessment Test Timetable
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
              <table className="age-criteria-table">
                <thead>
                  <tr>
                    <th className="age-criteria-cell">
                      <strong>Dates</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Nursery</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Jr. Kg</strong>
                    </th>
                    <th className="age-criteria-cell">
                      <strong>Sr Kg</strong>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {examRows.map((row) => (
                    <tr key={row.date}>
                      <td className="age-criteria-cell">{row.date}</td>
                      <td className="age-criteria-cell">{row.nursery}</td>
                      <td className="age-criteria-cell">{row.jrKg}</td>
                      <td className="age-criteria-cell">{row.srKg}</td>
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
