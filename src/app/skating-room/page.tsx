import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SkatingRoomGallerySection from '@/components/SkatingRoomGallerySection';
import './skating-room.css';

export const metadata: Metadata = {
  title: 'Skating Room – Flower Valley',
  description:
    'Explore the Skating Room sports and roller-skating training facility at Flower Valley International School, Surat.',
};

export default function SkatingRoomPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9785"
        className="elementor elementor-9785 elementor-kit-9622"
      >
        <PageHeader
          title="Skating Room"
          backgroundImage="/images/IMG_1942-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Skating Room" }]}
        />
        <SkatingRoomGallerySection />
      </div>
    </main>
  );
}
