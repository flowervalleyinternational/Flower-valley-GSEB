import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import CurriculumContentSection from '@/components/CurriculumContentSection';
import './curriculum.css';

export const metadata: Metadata = {
  title: 'Curriculum – Flower Valley',
  description:
    'Explore the CBSE and NEP-aligned Curriculum at Flower Valley International School — fostering holistic development and 21st-century skills from Primary to Higher Secondary.',
};

export default function CurriculumPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="10116"
        className="elementor elementor-10116 elementor-kit-9622"
      >
        <PageHeader
          title="Curriculum"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Curriculum" }]}
        />
        <CurriculumContentSection />
      </div>
    </main>
  );
}
