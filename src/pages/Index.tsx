import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import BenefitsSection from '@/components/BenefitsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import StepsSection from '@/components/StepsSection';
import GallerySection from '@/components/GallerySection';
import FAQSection from '@/components/FAQSection';
import ContactsSection from '@/components/ContactsSection';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import SEOHead from '@/components/SEOHead';
import SchemaMarkup from '@/components/SchemaMarkup';
import AccessibilityWidget from '@/components/AccessibilityWidget';

export default function Index() {
  return (
    <>
      <SEOHead />
      <SchemaMarkup />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <BenefitsSection />
        <TestimonialsSection />
        <StepsSection />
        <GallerySection />
        <FAQSection />
        <ContactsSection />
      </main>
      <Footer />
      <CookieBanner />
      <AccessibilityWidget />
    </>
  );
}
