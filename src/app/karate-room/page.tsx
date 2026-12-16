import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import KarateRoomGallerySection from '@/components/KarateRoomGallerySection';
import './karate-room.css';

export const metadata: Metadata = {
  title: 'Karate Room – Flower Valley',
  description:
    'Explore the Karate Room martial arts and self-defense training facility at Flower Valley International School, Surat.',
};

export default function KarateRoomPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9787"
        className="elementor elementor-9787 elementor-kit-9622"
      >
        <PageHeader
          title="Karate Room"
          backgroundImage="/images/IMG_1938-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Karate Room" }]}
        />
        <KarateRoomGallerySection />
      </div>
    </main>
  );
}
