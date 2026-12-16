import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SubjectsOfferedContentSection from '@/components/SubjectsOfferedContentSection';
import './subjects-offered.css';

export const metadata: Metadata = {
  title: 'Subjects Offered – Flower Valley',
  description:
    'Explore the Subjects Offered at Flower Valley International School across Grades I–V, VI–VII, and XI/XII Science, Commerce, and Humanities streams.',
};

export default function SubjectsOfferedPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9757"
        className="elementor elementor-9757 elementor-kit-9622"
      >
        <PageHeader
          title="Subjects offered"
          backgroundImage="/images/page-header-bg.jpg"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Subjects Offered" }]}
        />
        <SubjectsOfferedContentSection />
      </div>
    </main>
  );
}
