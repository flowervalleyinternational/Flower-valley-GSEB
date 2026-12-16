import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import UpperPrimaryContentSection from '@/components/UpperPrimaryContentSection';
import '../primary/primary.css';

export const metadata: Metadata = {
  title: 'Upper Primary – Flower Valley',
  description:
    'Explore the Upper Primary programme at Flower Valley International School — supporting students in transitioning from foundational learning to advanced concepts in English, Mathematics, Science, and Social Science.',
};

export default function UpperPrimaryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9747"
        className="elementor elementor-9747 elementor-kit-9622"
      >
        <PageHeader
          title="Upper Primary Programme – FVIS"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Programs', href: '/programs' },
            { label: 'Upper Primary' },
          ]}
        />
        <UpperPrimaryContentSection />
      </div>
    </main>
  );
}
