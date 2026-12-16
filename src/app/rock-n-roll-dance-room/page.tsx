import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FacilityPhotoGallerySection, {
  type FacilityGalleryImage,
} from '@/components/FacilityPhotoGallerySection';
import '../computer-lab/computer-lab.css';

export const metadata: Metadata = {
  title: 'Rock ‘N’ Roll Dance Room – Flower Valley',
  description:
    "Explore the Rock 'N' Roll Dance Room at Flower Valley International School — dedicated space for choreography, classical and contemporary movement.",
};

const dancePhotos: FacilityGalleryImage[] = [
  { src: '/images/TCP_0237-scaled.jpg', title: 'Dance Room 1', alt: "Flower Valley International School Rock 'N' Roll Dance Room" },
  { src: '/images/TCP_0245-scaled.jpg', title: 'Dance Room 2', alt: 'Dance training session at Flower Valley International School' },
  { src: '/images/TCP_0207-scaled.jpg', title: 'Dance Room 3', alt: 'Student choreography at Flower Valley International School' },
  { src: '/images/TCP_0209-scaled.jpg', title: 'Dance Room 4', alt: 'Group dance practice at Flower Valley International School' },
  { src: '/images/TCP_0214-scaled.jpg', title: 'Dance Room 5', alt: 'Performing arts space at Flower Valley International School' },
  { src: '/images/dance-2-scaled.webp', title: 'Dance Room 6', alt: 'Dance class expression at Flower Valley International School' },
  { src: '/images/dancxe-3-scaled.webp', title: 'Dance Room 7', alt: 'Dance rhythm workshop at Flower Valley International School' },
  { src: '/images/dance-1-scaled.webp', title: 'Dance Room 8', alt: 'Dance studio practice at Flower Valley International School' },
];

export default function RockNRollDanceRoomPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9770"
        className="elementor elementor-9770 elementor-kit-9622"
      >
        <PageHeader
          title="Rock 'N' Roll Dance Room"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Rock ‘N’ Roll Dance Room' },
          ]}
        />
        <FacilityPhotoGallerySection
          photos={dancePhotos}
          label="Rock 'N' Roll Dance Room"
          slideshowId="dance-gallery"
        />
      </div>
    </main>
  );
}
