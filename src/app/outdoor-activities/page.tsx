import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import OutdoorActivitiesContentSection from '@/components/OutdoorActivitiesContentSection';
import './outdoor-activities.css';

export const metadata: Metadata = {
  title: 'Outdoor Activities – Flower Valley',
  description:
    'Explore Outdoor Activities at Flower Valley International School, including inter-house competitions, sports activities, student participation, and campus showcase.',
};

export default function OutdoorActivitiesPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="10192"
        className="elementor elementor-10192 elementor-kit-9622"
      >
        <PageHeader
          title="Outdoor Activities"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Outdoor Activities" }]}
        />
        <OutdoorActivitiesContentSection />
      </div>
    </main>
  );
}
