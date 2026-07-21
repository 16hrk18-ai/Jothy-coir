/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import QualityAssurance from './components/QualityAssurance';
import Infrastructure from './components/Infrastructure';
import Gallery from './components/Gallery';
import Documentation from './components/Documentation';
import InquiryPortal from './components/InquiryPortal';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* Dynamic Glassmorphic Navigation Bar */}
      <Navbar />

      <main>
        {/* Majestic Hero Banner */}
        <Hero />

        {/* Product Catalog & Specifications Calculator */}
        <Products />

        {/* Manufacturing Protocols & Quality Standards */}
        <QualityAssurance />

        {/* Facility & Production Statistics Ticker */}
        <Infrastructure />

        {/* Dynamic Image Gallery & Tour Hub */}
        <Gallery />

        {/* Technical PDF Downloads & Global Specifications */}
        <Documentation />

        {/* Multi-step Interactive Inquiry Portal & Sales Desk */}
        <InquiryPortal />
      </main>

      {/* Corporate Brand Footer */}
      <Footer />
    </div>
  );
}

