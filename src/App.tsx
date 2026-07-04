/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureDishes from './components/SignatureDishes';
import FullMenu from './components/FullMenu';
import SpecialOffers from './components/SpecialOffers';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ReservationForm from './components/ReservationForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Chefs from './components/Chefs';

export default function App() {
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      // Offset scroll slightly to account for the sticky navbar
      const navbarOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="restaurant-landing-root" className="min-h-screen bg-bg-warm font-sans text-text-dark select-none relative">
      {/* Sticky Top Navigation */}
      <Navbar onScrollToSection={handleScrollToSection} />

      {/* Main Page Layout Sections */}
      <main id="restaurant-main-content">
        {/* 1. Hero */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* 2. About Us & Counters */}
        <About />

        {/* Bonus: Professional Chefs team roster */}
        <Chefs />

        {/* 3. Signature Dishes */}
        <SignatureDishes onScrollToSection={handleScrollToSection} />

        {/* 4. Full Menu & Filters */}
        <FullMenu />

        {/* 5. Special Offers */}
        <SpecialOffers />

        {/* 6. Photo Gallery */}
        <Gallery />

        {/* 7. Testimonials/Reviews */}
        <Reviews />

        {/* 8. Reservation Form */}
        <ReservationForm />

        {/* 9. Contact details & Interactive Map */}
        <Contact />
      </main>

      {/* 10. Footer section */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Floating Action WhatsApp Help Widget */}
      <WhatsAppButton />
    </div>
  );
}

