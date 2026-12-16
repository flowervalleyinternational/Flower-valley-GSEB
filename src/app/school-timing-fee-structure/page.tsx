import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SchoolTimingFeeStructureContentSection from '@/components/SchoolTimingFeeStructureContentSection';
import './school-timing-fee-structure.css';

export const metadata: Metadata = {
  title: 'School Timing/ Fee Structure – Flower Valley',
  description:
    'View the School Timing and Annual Tuition Fee Structure (2026-27) for Class I to V and Class VI to VIII at Flower Valley International School.',
};

export default function SchoolTimingFeeStructurePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9837"
        className="elementor elementor-9837 elementor-kit-9622"
      >
        <PageHeader
          title="School Timing & Fee Structure"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "School Timing/ Fee Structure" }]}
        />
        <SchoolTimingFeeStructureContentSection />
      </div>
    </main>
  );
}
