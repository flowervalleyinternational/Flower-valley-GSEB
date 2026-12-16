import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import CircularContentSection from '@/components/CircularContentSection';
import './circular.css';

export const metadata: Metadata = {
  title: 'Circular – Flower Valley',
  description:
    'Read official school circulars and announcements from Flower Valley International School, including Olympiad Examination schedules and important instructions.',
};

export default function CircularPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9853"
        className="elementor elementor-9853 elementor-kit-9622"
      >
        <PageHeader
          title="Circulars"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Circular" }]}
        />
        <CircularContentSection />
      </div>
    </main>
  );
}
