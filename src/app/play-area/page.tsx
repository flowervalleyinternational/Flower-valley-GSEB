import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PlayAreaGallerySection from '@/components/PlayAreaGallerySection';
import './play-area.css';

export const metadata: Metadata = {
  title: 'Play Area – Flower Valley',
  description:
    'Explore the Play Area infrastructure and recreational facilities at Flower Valley International School, Surat.',
};

export default function PlayAreaPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9775"
        className="elementor elementor-9775 elementor-kit-9622"
      >
        <PageHeader
          title="Play Area"
          backgroundImage="/images/TCP_0155-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Play Area" }]}
        />
        <PlayAreaGallerySection />
      </div>
    </main>
  );
}
