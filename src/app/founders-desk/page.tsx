import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FoundersDeskMessagesSection from '@/components/FoundersDeskMessagesSection';
import './founders-desk.css';

export const metadata: Metadata = {
  title: 'Founders Desk – Flower Valley',
  description:
    'Read messages from the Founders and Trustees of Flower Valley International School — Shri Rameshbhai Tulsibhai Bhalani and Mr. Nilesh Jasani.',
};

export default function FoundersDeskPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="322"
        className="elementor elementor-322 elementor-kit-9622"
      >
        <PageHeader
          title="Founders Desk"
          backgroundImage="/images/page-header-title.jpg"
          elementIds={['d6a4179', 'ff5e94b', '0d74e04', '075025e', 'd44e37b']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team", href: "/fvis-at-a-glance" }, { label: "Founders Desk" }]}
        />
        <FoundersDeskMessagesSection />
      </div>
    </main>
  );
}
