import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PrePrimaryContentSection from '@/components/PrePrimaryContentSection';
import './pre-primary.css';

export const metadata: Metadata = {
  title: 'Pre-Primary – Flower Valley',
  description:
    'Explore the Pre-Primary programme at Flower Valley International School — joyful, engaging, and hands-on early childhood learning through art, music, dance, and foundational numeracy.',
};

export default function PrePrimaryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="874"
        className="elementor elementor-874 elementor-kit-9622"
      >
        <PageHeader
          title="Pre-Primary – FVIS"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Pre-Primary" }]}
        />
        <PrePrimaryContentSection />
      </div>
    </main>
  );
}
