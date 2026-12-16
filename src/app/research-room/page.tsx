import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FacilityPhotoGallerySection, {
  type FacilityGalleryImage,
} from '@/components/FacilityPhotoGallerySection';
import '../computer-lab/computer-lab.css';

export const metadata: Metadata = {
  title: 'Research Room – Flower Valley',
  description:
    'Explore the Research Room at Flower Valley International School — a discovery space encouraging scientific curiosity, inquiry, and hands-on experimentation.',
};

const researchPhotos: FacilityGalleryImage[] = [
  { src: '/images/TCP_0016-scaled.jpg', title: 'Research Room 1', alt: 'Flower Valley International School Research Room' },
  { src: '/images/TCP_0014-scaled.jpg', title: 'Research Room 2', alt: 'Inquiry-based exploration at Flower Valley International School' },
  { src: '/images/TCP_0031-scaled.jpg', title: 'Research Room 3', alt: 'Hands-on student research at Flower Valley International School' },
  { src: '/images/program-image-1.jpg', title: 'Research Room 4', alt: 'Collaborative learning in the Research Room' },
];

export default function ResearchRoomPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9770"
        className="elementor elementor-9770 elementor-kit-9622"
      >
        <PageHeader
          title="Research Room"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Research Room' },
          ]}
        />
        <FacilityPhotoGallerySection
          photos={researchPhotos}
          label="Research Room"
          slideshowId="research-gallery"
        />
      </div>
    </main>
  );
}
