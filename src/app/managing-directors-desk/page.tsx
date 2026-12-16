import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ManagingDirectorsDeskMessageSection from '@/components/ManagingDirectorsDeskMessageSection';
import './managing-directors-desk.css';

export const metadata: Metadata = {
  title: 'Managing Director’s Desk – Flower Valley',
  description:
    'Read the message from Jignesh Gothadiya, Educational Advisor & Managing Trustee at Flower Valley International School.',
};

export default function ManagingDirectorsDeskPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="796"
        className="elementor elementor-796 elementor-kit-9622"
      >
        <PageHeader
          title="Jignesh Gothadiya"
          backgroundImage="/images/IMG_1939-scaled.jpg"
          elementIds={['d6a4179', 'ff5e94b', '0d74e04', '075025e', 'd44e37b']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team", href: "/fvis-at-a-glance" }, { label: "Managing Director’s Desk" }]}
        />
        <ManagingDirectorsDeskMessageSection />
      </div>
    </main>
  );
}
