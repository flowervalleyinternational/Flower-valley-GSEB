import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ComputerLabGallerySection from '@/components/ComputerLabGallerySection';
import './computer-lab.css';

export const metadata: Metadata = {
  title: 'Computer Lab – Flower Valley',
  description:
    'Explore the Computer Lab infrastructure and learning facilities at Flower Valley International School, Surat.',
};

export default function ComputerLabPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9770"
        className="elementor elementor-9770 elementor-kit-9622"
      >
        <PageHeader
          title="Computer Lab"
          backgroundImage="/images/TCP_0357-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Computer Lab" }]}
        />
        <ComputerLabGallerySection />
      </div>
    </main>
  );
}

