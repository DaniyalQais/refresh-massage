import React from 'react';
import Hero from './components/Hero';
import DigitalMenu from './components/DigitalMenu';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-off-white">
      <Navbar />
      <Hero />
      <DigitalMenu />
      <Experience />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
