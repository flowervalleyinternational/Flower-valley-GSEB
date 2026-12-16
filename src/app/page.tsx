'use client';

import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FourCsSection from '@/components/FourCsSection';
import ActivitiesSection from '@/components/ActivitiesSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import AdmissionPopupModal from '@/components/AdmissionPopupModal';
import './home.css';

export default function HomePage() {
  return (
    <main>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="13"
        className="elementor elementor-13 elementor-kit-9622"
      >
        <HeroSection />
        <AboutSection />
        <FourCsSection />
        <ActivitiesSection />
        <GallerySection />
        <ContactSection />
        <TestimonialsSection />
      </div>
      <AdmissionPopupModal />
    </main>
  );
}
