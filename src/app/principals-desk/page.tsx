import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PrincipalsDeskMessageSection from '@/components/PrincipalsDeskMessageSection';
import './principals-desk.css';

export const metadata: Metadata = {
  title: 'Principals Desk – Flower Valley',
  description:
    'Read the message from Mrs. Pooja Mandviwala, Principal of Flower Valley International School.',
};

export default function PrincipalsDeskPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="775"
        className="elementor elementor-775 elementor-kit-9622"
      >
        <PageHeader
          title="Mrs. Pooja Mandviwala"
          backgroundImage="/images/IMG_1939-scaled.jpg"
          elementIds={['d6a4179', 'ff5e94b', '0d74e04', '075025e', 'd44e37b']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team", href: "/fvis-at-a-glance" }, { label: "Principals Desk" }]}
        />
        <PrincipalsDeskMessageSection />
      </div>
    </main>
  );
}
