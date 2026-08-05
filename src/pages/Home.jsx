import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import QuickLinks from '../components/QuickLinks';
import About from '../components/About';
import Services from '../components/Services';
import Fleet from '../components/Fleet';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <QuickLinks />
      <About />
      <Services />
      <Fleet />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Home;
