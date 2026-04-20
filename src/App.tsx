import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ReelsSection from './components/ReelsSection';
import GraphicDesignSection from './components/GraphicDesignSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import RefundPolicy from './components/RefundPolicy';
import ServicesPricingPage from './components/ServicesPricingPage';
import Preloader from './components/Preloader';

export default function App() {
  return (
    <>
      <Preloader />
      <Routes>
      <Route path="/" element={
        <div className="min-h-screen overflow-x-hidden w-full" style={{ fontFamily: "'Inter', sans-serif" }}>
          <Navbar />
          <HeroSection />
          <ServicesSection />
          <ReelsSection />
          <GraphicDesignSection />
          <AboutSection />
          <TestimonialsSection />
          <CTASection />
          <ContactSection />
          <Footer />
          <FloatingWhatsApp />
        </div>
      } />
      <Route path="/services-pricing" element={<ServicesPricingPage />} />
      <Route path="/terms-conditions" element={<TermsConditions />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      </Routes>
    </>
  );
}
