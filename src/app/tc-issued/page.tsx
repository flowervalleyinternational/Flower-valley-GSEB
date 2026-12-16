import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import TransferCertificateLookupSection from '@/components/TransferCertificateLookupSection';
import '../age-criteria/age-criteria.css';

export const metadata: Metadata = {
  title: 'Transfer Certificate – Flower Valley',
  description:
    'Verify Transfer Certificates (TC Issued) at Flower Valley International School using student Admission Number and Date of Birth.',
};

export default function TcIssuedPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="9802"
        className="elementor elementor-9802 elementor-kit-9622"
      >
        <PageHeader
          title="Transfer Certificate"
          backgroundImage="/images/page-header-title.jpg"
          backgroundPosition="top center"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Transfer Certificate' },
          ]}
        />
        <TransferCertificateLookupSection />
      </div>
    </main>
  );
}
