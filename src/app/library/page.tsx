import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import LibraryGallerySection from '@/components/LibraryGallerySection';
import './library.css';

export const metadata: Metadata = {
  title: 'Library – Flower Valley',
  description:
    'Explore the Library infrastructure and reading resources at Flower Valley International School, Surat.',
};

export default function LibraryPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9772"
        className="elementor elementor-9772 elementor-kit-9622"
      >
        <PageHeader
          title="Library"
          backgroundImage="/images/redd-francisco-9o8YdYGTT64-unsplash.jpg"
          elementIds={['83e12b6', 'a061eae', '7483751', 'b16fd25', 'ef83677']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Library" }]}
        />
        <LibraryGallerySection />
      </div>
    </main>
  );
}
