import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PedagogyContentSection from '@/components/PedagogyContentSection';
import './pedagogy.css';

export const metadata: Metadata = {
  title: 'Pedagogy – Flower Valley',
  description:
    'Explore Pedagogy at Flower Valley International School — Competency-Based Education, Project-Based Learning, flipped learning, and our Research & Development (R&D) program.',
};

export default function PedagogyPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9753"
        className="elementor elementor-9753 elementor-kit-9622"
      >
        <PageHeader
          title="Pedagogy"
          backgroundImage="/images/page-header-bg.jpg"
          elementIds={['6dfc4f6', '93e5400', '9c6c3cc', '7d1b52e', '8a56b0d']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Pedagogy" }]}
        />
        <PedagogyContentSection />
      </div>
    </main>
  );
}
