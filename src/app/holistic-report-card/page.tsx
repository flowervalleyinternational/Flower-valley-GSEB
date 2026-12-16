import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import HolisticReportCardContentSection from '@/components/HolisticReportCardContentSection';
import './holistic-report-card.css';

export const metadata: Metadata = {
  title: 'Holistic Report Card – Flower Valley',
  description:
    'Explore the Holistic Progress Card at Flower Valley International School — continuous scholastic and co-scholastic evaluation capturing every child’s growth, achievements, and skills.',
};

export default function HolisticReportCardPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9755"
        className="elementor elementor-9755 elementor-kit-9622"
      >
        <PageHeader
          title="Holistic Progress Card"
          backgroundImage="/images/page-header-title.jpg"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Holistic Report Card" }]}
        />
        <HolisticReportCardContentSection />
      </div>
    </main>
  );
}
