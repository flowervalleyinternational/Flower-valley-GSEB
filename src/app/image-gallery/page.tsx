import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ImageGallerySection from '@/components/ImageGallerySection';
import './image-gallery.css';

export const metadata: Metadata = {
  title: 'Image Gallery – Flower Valley',
  description:
    'Explore moments of learning, activities, celebrations, and sports in the Image Gallery of Flower Valley International School, Surat.',
};

export default function ImageGalleryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="152"
        className="elementor elementor-152 elementor-kit-9622"
      >
        <PageHeader
          title="Image gallery"
          backgroundImage="/images/IMG_7288-4-scaled.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Image Gallery" }]}
        />
        <ImageGallerySection />
      </div>
    </main>
  );
}
