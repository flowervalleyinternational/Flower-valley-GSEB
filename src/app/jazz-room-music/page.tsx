import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FacilityPhotoGallerySection, {
  type FacilityGalleryImage,
} from '@/components/FacilityPhotoGallerySection';
import '../computer-lab/computer-lab.css';

export const metadata: Metadata = {
  title: 'Jazz Room – Music – Flower Valley',
  description:
    'Explore the Jazz Room music facility at Flower Valley International School — fostering musical rhythm, vocal training, and instrumental creativity.',
};

const musicPhotos: FacilityGalleryImage[] = [
  { src: '/images/TCP_0302-scaled.jpg', title: 'Jazz Room Music 1', alt: 'Flower Valley International School Jazz Room Music' },
  { src: '/images/music-4-scaled.webp', title: 'Jazz Room Music 2', alt: 'Students practicing music at Flower Valley International School' },
  { src: '/images/music-5-scaled.webp', title: 'Jazz Room Music 3', alt: 'Instrumental music session at Flower Valley International School' },
  { src: '/images/TCP_0313-scaled.jpg', title: 'Jazz Room Music 4', alt: 'Flower Valley International School Music Studio' },
  { src: '/images/TCP_0333-scaled.jpg', title: 'Jazz Room Music 5', alt: 'Acoustic instruments at Flower Valley International School' },
  { src: '/images/music-1-scaled.webp', title: 'Jazz Room Music 6', alt: 'Keyboard and music learning at Flower Valley International School' },
  { src: '/images/TCP_0323-scaled.jpg', title: 'Jazz Room Music 7', alt: 'Student music rehearsal at Flower Valley International School' },
  { src: '/images/TCP_0322-scaled.jpg', title: 'Jazz Room Music 8', alt: 'Music training classroom at Flower Valley International School' },
  { src: '/images/music-3-scaled.webp', title: 'Jazz Room Music 9', alt: 'Percussion instruments in Jazz Room at Flower Valley International School' },
  { src: '/images/music-2-scaled.webp', title: 'Jazz Room Music 10', alt: 'Creative music education at Flower Valley International School' },
];

export default function JazzRoomMusicPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9770"
        className="elementor elementor-9770 elementor-kit-9622"
      >
        <PageHeader
          title="Jazz Room Music"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Jazz Room – Music' },
          ]}
        />
        <FacilityPhotoGallerySection
          photos={musicPhotos}
          label="Jazz Room Music"
          slideshowId="music-gallery"
        />
      </div>
    </main>
  );
}
