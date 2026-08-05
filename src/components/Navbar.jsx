import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, MapPin } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-secondary/90 backdrop-blur-md py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-primary' : 'text-white'}`}>
              Happy <span className={isScrolled ? 'text-secondary' : 'text-accent'}>Cab</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`font-medium transition-colors hover:text-primary ${isScrolled ? 'text-gray-700' : 'text-gray-200'}`}
              >
                {link.name}
              </a>
            ))}
            {showPhone ? (
              <a href="tel:+918740884974" className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md">
                <PhoneCall size={18} />
                +91 8740 884974
              </a>
            ) : (
              <button onClick={() => setShowPhone(true)} className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md">
                <PhoneCall size={18} />
                Book Now
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-gray-800' : 'text-white'}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary border-b"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              {showPhone ? (
                <a href="tel:+918740884974" className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-md font-bold w-full">
                  <PhoneCall size={20} />
                  +91 8740 884974
                </a>
              ) : (
                <button onClick={() => setShowPhone(true)} className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-md font-bold w-full">
                  <PhoneCall size={20} />
                  Call Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
