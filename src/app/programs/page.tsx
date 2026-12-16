import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ProgramsGridSection from '@/components/ProgramsGridSection';
import ProgramsWhyChooseSection from '@/components/ProgramsWhyChooseSection';
import ProgramsFeaturesSection from '@/components/ProgramsFeaturesSection';
import ProgramsTestimonialsSection from '@/components/ProgramsTestimonialsSection';
import ProgramsFaqSection from '@/components/ProgramsFaqSection';
import './programs.css';

export const metadata: Metadata = {
  title: 'Programs – Flower Valley',
  description:
    'Explore our early learning and enrichment programs at Flower Valley International School — Playgroup, Nursery, Junior KG, Activity Programs, Music & Movement, Outdoor Play, Cognitive Skill Building, and Social Skill Growth.',
};

export default function ProgramsPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="861"
        className="elementor elementor-861 elementor-kit-9622"
      >
        <PageHeader
          title="Our programs"
          backgroundImage="/images/page-header-bg1.jpg"
          backgroundPosition="center center"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs" }]}
        />
        <ProgramsGridSection />
        <ProgramsWhyChooseSection />
        <ProgramsFeaturesSection />
        <ProgramsTestimonialsSection />
        <ProgramsFaqSection />
      </div>
    </main>
  );
}
