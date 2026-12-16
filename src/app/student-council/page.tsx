import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import StudentCouncilContentSection from '@/components/StudentCouncilContentSection';
import './student-council.css';

export const metadata: Metadata = {
  title: 'Student Council – Flower Valley',
  description:
    'Learn about the Student Council at Flower Valley International School, including Head Boy, Head Girl, House Captains, Prefects, Club Directors, and inter-house activities.',
};

export default function StudentCouncilPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="10183"
        className="elementor elementor-10183 elementor-kit-9622"
      >
        <PageHeader
          title="Student Council"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Student Council" }]}
        />
        <StudentCouncilContentSection />
      </div>
    </main>
  );
}
