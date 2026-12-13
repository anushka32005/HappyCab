import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [showPhone, setShowPhone] = useState(false);

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Luxury Cab" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          
          {/* Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/50 text-blue-300 font-semibold text-sm mb-6">
              32+ Years of Excellence in Kota
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Reliable Taxi Service in <span className="text-primary">Kota</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              Premium, safe, and comfortable rides for local, outstation, and airport transfers. Experience the best cab service in Rajasthan.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {showPhone ? (
                <a href="tel:+919773860537" className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-primary/50 flex items-center gap-2">
                  +91 8740 884974
                </a>
              ) : (
                <button onClick={() => setShowPhone(true)} className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-primary/50 flex items-center gap-2">
                  Call Now
                </button>
              )}
              <a href="https://wa.me/919773860537" target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-500/50 flex items-center gap-2">
                WhatsApp
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-white">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-secondary" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 text-sm">
                  {'★★★★½'.split('').map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <p className="text-sm text-gray-300 font-medium">4.5/5 from 154+ Reviews</p>
              </div>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default Hero;
