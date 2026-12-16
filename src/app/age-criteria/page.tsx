import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AgeCriteriaContentSection from '@/components/AgeCriteriaContentSection';
import './age-criteria.css';

export const metadata: Metadata = {
  title: 'Age Criterea – Flower Valley',
  description:
    'Check the admission age criteria for Jr. K.G., Sr. K.G., Balvatika, and Grade 1 at Flower Valley International School.',
};

export default function AgeCriteriaPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Age Criterea"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Age Criterea" }]}
        />
        <AgeCriteriaContentSection />
      </div>
    </main>
  );
}
