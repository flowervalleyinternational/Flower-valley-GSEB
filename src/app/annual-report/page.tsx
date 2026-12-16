import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AnnualReportContentSection from '@/components/AnnualReportContentSection';
import './annual-report.css';

export const metadata: Metadata = {
  title: 'Annual Report – Flower Valley',
  description:
    'Read the Annual Report for the academic year 2025–26 at Flower Valley International School, highlighting academic excellence, competitions, leadership, sports, celebrations, and growth.',
};

export default function AnnualReportPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9849"
        className="elementor elementor-9849 elementor-kit-9622"
      >
        <PageHeader
          title="Annual Report"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Annual Report" }]}
        />
        <AnnualReportContentSection />
      </div>
    </main>
  );
}
