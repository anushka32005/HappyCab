import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-tighter text-white block mb-6">
              Ride <span className="text-primary">Sure</span>
            </a>
            <p className="mb-6 leading-relaxed">
              Premium, safe, and reliable taxi service in Kota, Rajasthan. Over 32 years of experience providing the best travel solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                <span className="text-sm font-bold w-5 h-5 flex items-center justify-center">FB</span>
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                <span className="text-sm font-bold w-5 h-5 flex items-center justify-center">IG</span>
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                <span className="text-sm font-bold w-5 h-5 flex items-center justify-center">TW</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#fleet" className="hover:text-primary transition-colors">Our Fleet</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary transition-colors">Local City Rides</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Airport Transfers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Outstation Trips</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Corporate Travel</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Wedding Cars</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <span>2-CH-31, Vigyan Nagar, Kota, Rajasthan - 324005</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span>+91 8740 884974 / 919773860537</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span>nareshmakhija88@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} RideSure Cab. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
