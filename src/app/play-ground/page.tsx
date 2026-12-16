import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PlayGroundGallerySection from '@/components/PlayGroundGallerySection';
import './play-ground.css';

export const metadata: Metadata = {
  title: 'Play Ground – Flower Valley',
  description:
    'Explore the Play Ground outdoor sports and recreational facilities at Flower Valley International School, Surat.',
};

export default function PlayGroundPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9783"
        className="elementor elementor-9783 elementor-kit-9622"
      >
        <PageHeader
          title="Play Ground"
          backgroundImage="/images/TCP_0147-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Play Ground" }]}
        />
        <PlayGroundGallerySection />
      </div>
    </main>
  );
}
