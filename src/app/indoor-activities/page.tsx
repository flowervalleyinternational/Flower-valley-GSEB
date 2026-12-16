import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import IndoorActivitiesContentSection from '@/components/IndoorActivitiesContentSection';
import './indoor-activities.css';

export const metadata: Metadata = {
  title: 'Indoor Activities – Flower Valley',
  description:
    'Explore Indoor Activities at Flower Valley International School, including inter-house competitions, student participation, clubs, and campus showcase.',
};

export default function IndoorActivitiesPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="10190"
        className="elementor elementor-10190 elementor-kit-9622"
      >
        <PageHeader
          title="Indoor Activities"
          backgroundImage="/images/TCP_0061-scaled.jpg"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Indoor Activities" }]}
        />
        <IndoorActivitiesContentSection />
      </div>
    </main>
  );
}
