import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import MandatoryPublicDisclosureSection from '@/components/MandatoryPublicDisclosureSection';
import './mandatory-public-disclosure.css';

export const metadata: Metadata = {
  title: 'Mandatory Public Disclosure – Flower Valley',
  description:
    'Mandatory Public Disclosure details, official documents, staff information, and school infrastructure for Flower Valley International School.',
};

export default function MandatoryPublicDisclosurePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9810"
        className="elementor elementor-9810 elementor-kit-9622"
      >
        <PageHeader
          title="Mandatory Public Disclosure"
          backgroundImage="/images/page-header-bg1.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Mandatory Public Disclosure" }]}
        />
        <MandatoryPublicDisclosureSection />
      </div>
    </main>
  );
}
