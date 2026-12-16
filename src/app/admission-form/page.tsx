import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AdmissionFormSection from '@/components/AdmissionFormSection';
import './admission-form.css';

export const metadata: Metadata = {
  title: 'Admission Form – Flower Valley',
  description:
    'Fill out the online admission registration form for Flower Valley International School, Variyav, Surat.',
};

export default function AdmissionFormPage() {
  return (
    <main
      id="content"
      className="site-main post-10240 page type-page status-publish hentry"
    >
      <PageHeader
        title="Admission Form"
        backgroundImage="/images/page-header-bg.jpg"
        variant="kiddin"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admission Form" }]}
      />
      <AdmissionFormSection />
    </main>
  );
}
