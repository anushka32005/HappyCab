import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Get In Touch</h4>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Contact Happy Cab</h2>
          <p className="text-gray-600 text-lg">Need a ride or have a question? We're available 24/7 to assist you with your booking.</p>
        </div>

        <div className="max-w-2xl mx-auto bg-secondary rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Contact Information */}
          <div className="text-white p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
            
            <h3 className="text-3xl font-bold mb-8 relative z-10">Contact Information</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Our Location</h4>
                  <p className="text-gray-300">2-CH-31, Vigyan Nagar, Kota, Rajasthan - 324005</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Phone Numbers</h4>
                  <p className="text-gray-300">+91 8740 884974<br/>+91 9468 784024</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Email Address</h4>
                  <p className="text-gray-300">nareshmakhija88@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Operating Hours</h4>
                  <p className="text-gray-300">24 Hours / 7 Days a week</p>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10">
              <a href="https://wa.me/918740884974" target="_blank" rel="noreferrer" className="inline-block w-full text-center bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-green-500/30">
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
