import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FvisGlanceHistorySection from '@/components/FvisGlanceHistorySection';
import FvisGlanceApproachSection from '@/components/FvisGlanceApproachSection';
import FvisGlancePhilosophySection from '@/components/FvisGlancePhilosophySection';
import FvisGlanceFourCsSection from '@/components/FvisGlanceFourCsSection';
import './fvis-at-a-glance.css';

export const metadata: Metadata = {
  title: 'About Us – Flower Valley | FVIS @ a glance',
  description:
    'Learn about Flower Valley International School — our history & heritage since 2010, our mission & vision, educational philosophy, and the 4Cs pedagogy.',
};

export default function FvisAtAGlancePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="1597"
        className="elementor elementor-1597 elementor-kit-9622"
      >
        <PageHeader
          title="About us"
          backgroundImage="/images/page-header-title.jpg"
          elementIds={['075a273', '5354cd6', 'de74631', '3bee916', '86bca6c']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />
        <FvisGlanceHistorySection />
        <FvisGlanceApproachSection />
        <FvisGlancePhilosophySection />
        <FvisGlanceFourCsSection />
      </div>
    </main>
  );
}
