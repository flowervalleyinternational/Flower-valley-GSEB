import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SecondaryContentSection from '@/components/SecondaryContentSection';
import './secondary.css';

export const metadata: Metadata = {
  title: 'Secondary – Flower Valley',
  description:
    'Explore the Secondary programme at Flower Valley International School — following the CBSE curriculum to build academic excellence, leadership, life skills, and future career readiness.',
};

export default function SecondaryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9767"
        className="elementor elementor-9767 elementor-kit-9622"
      >
        <PageHeader
          title="Secondary Programme – FVIS"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Secondary" }]}
        />
        <SecondaryContentSection />
      </div>
    </main>
  );
}
