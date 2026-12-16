import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ContactUsMainSection from '@/components/ContactUsMainSection';
import ContactUsMapSection from '@/components/ContactUsMapSection';
import './contact-us.css';

export const metadata: Metadata = {
  title: 'Contact Us – Flower Valley',
  description:
    'Get in touch with Flower Valley International School in Variyav, Surat. Reach our admissions team, view school hours, send a message, or find us on the map.',
};

export default function ContactUsPage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="1006"
        className="elementor elementor-1006 elementor-kit-9622"
      >
        <PageHeader
          title="Contact Us"
          backgroundImage="/images/IMG_1938-scaled.jpg"
          elementIds={['4690152', '139d31d', 'e3ffc36', '4e1ccf7', '2c6a370']}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        />
        <ContactUsMainSection />
        <ContactUsMapSection />
      </div>
    </main>
  );
}
