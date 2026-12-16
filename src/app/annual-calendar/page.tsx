import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AnnualCalendarContentSection from '@/components/AnnualCalendarContentSection';
import './annual-calendar.css';

export const metadata: Metadata = {
  title: 'Annual Calendar – Flower Valley',
  description:
    'View and download the Annual Academic Calendar and Planner (2026-27) for Flower Valley International School.',
};

export default function AnnualCalendarPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9839"
        className="elementor elementor-9839 elementor-kit-9622"
      >
        <PageHeader
          title="Annual Calendar"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Annual Calendar" }]}
        />
        <AnnualCalendarContentSection />
      </div>
    </main>
  );
}
