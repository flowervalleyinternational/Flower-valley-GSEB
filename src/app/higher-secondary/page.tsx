import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import HigherSecondaryContentSection from '@/components/HigherSecondaryContentSection';
import './higher-secondary.css';

export const metadata: Metadata = {
  title: 'Higher Secondary – Flower Valley',
  description:
    'Explore the Higher Secondary programme at Flower Valley International School — offering Science, Commerce, and Humanities streams under the CBSE curriculum to prepare students for higher education, competitive exams, and future careers.',
};

export default function HigherSecondaryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9751"
        className="elementor elementor-9751 elementor-kit-9622"
      >
        <PageHeader
          title="Higher Secondary Programme – FVIS"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Higher Secondary" }]}
        />
        <HigherSecondaryContentSection />
      </div>
    </main>
  );
}
