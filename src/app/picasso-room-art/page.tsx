import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PicassoRoomArtGallerySection from '@/components/PicassoRoomArtGallerySection';
import './picasso-room-art.css';

export const metadata: Metadata = {
  title: 'Picasso Room Art – Flower Valley',
  description:
    'Explore the Picasso Room Art studio and visual arts facilities at Flower Valley International School, Surat.',
};

export default function PicassoRoomArtPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9779"
        className="elementor elementor-9779 elementor-kit-9622"
      >
        <PageHeader
          title="Picasso Room Art"
          backgroundImage="/images/IMG_1939-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Picasso Room Art" }]}
        />
        <PicassoRoomArtGallerySection />
      </div>
    </main>
  );
}
