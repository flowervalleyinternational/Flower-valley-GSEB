import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FacilityPhotoGallerySection, {
  type FacilityGalleryImage,
} from '@/components/FacilityPhotoGallerySection';
import '../computer-lab/computer-lab.css';

export const metadata: Metadata = {
  title: 'Press Release – Flower Valley',
  description:
    'Browse media highlights and press release gallery showcasing events, achievements, and milestones at Flower Valley International School.',
};

const pressPhotos: FacilityGalleryImage[] = Array.from({ length: 9 }, (_, i) => ({
  src: `/images/img-gallery-${i + 1}.jpg`,
  title: `Press Release ${i + 1}`,
  alt: `Flower Valley International School Press Release Highlight ${i + 1}`,
  width: 1200,
  height: 900,
}));

export default function PressReleasePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9770"
        className="elementor elementor-9770 elementor-kit-9622"
      >
        <PageHeader
          title="Press Release"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Media', href: '/image-gallery' },
            { label: 'Press Release' },
          ]}
        />
        <FacilityPhotoGallerySection
          photos={pressPhotos}
          label="Press Release"
          slideshowId="press-release-gallery"
        />
      </div>
    </main>
  );
}
