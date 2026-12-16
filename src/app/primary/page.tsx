import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PrimaryContentSection from '@/components/PrimaryContentSection';
import './primary.css';

export const metadata: Metadata = {
  title: 'Primary – Flower Valley',
  description:
    'Explore the Primary programme at Flower Valley International School — building a strong academic foundation in English, Mathematics, Science, and Social Studies alongside holistic co-curricular development.',
};

export default function PrimaryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9747"
        className="elementor elementor-9747 elementor-kit-9622"
      >
        <PageHeader
          title="Primary Programme – FVIS"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Primary" }]}
        />
        <PrimaryContentSection />
      </div>
    </main>
  );
}
