import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import VideoGallerySection from '@/components/VideoGallerySection';
import './video-gallery.css';

export const metadata: Metadata = {
  title: 'Video Gallery – Flower Valley',
  description:
    'Watch student activities, celebrations, field visits, yoga, and creative learning moments in the Video Gallery of Flower Valley International School, Surat.',
};

export default function VideoGalleryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="202"
        className="elementor elementor-202 elementor-kit-9622"
      >
        <PageHeader
          title="Video gallery"
          backgroundImage="/images/IMG_7288-4-scaled.jpg"
          elementIds={['6d73c46', 'bbe847d', 'fc498e5', '42f8040', 'ec6418a']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Video Gallery" }]}
        />
        <VideoGallerySection />
      </div>
    </main>
  );
}
