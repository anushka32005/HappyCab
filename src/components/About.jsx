import React from 'react';
import { ShieldCheck, Clock, ThumbsUp, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "32+ Years Experience",
      description: "Serving Kota since 1990s with a trusted track record of safe and timely journeys."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Professional Drivers",
      description: "Verified, well-trained, and courteous drivers ensuring a safe and pleasant ride."
    },
    {
      icon: <ThumbsUp className="w-8 h-8 text-primary" />,
      title: "Clean & Maintained Fleet",
      description: "Top-condition vehicles sanitized regularly for your hygiene and comfort."
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Widespread Coverage",
      description: "From local Kota trips to long outstation drops like Jaipur, Jodhpur & Udaipur."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1511527844068-006b95d162c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="About RideSure Cab" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-2xl shadow-xl z-20">
              <div className="text-5xl font-extrabold mb-1">32+</div>
              <div className="text-lg font-medium text-blue-100">Years of<br/>Trust</div>
            </div>
            {/* Decorative background shape */}
            <div className="absolute -top-6 -left-6 w-full h-full border-4 border-gray-100 rounded-2xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">About RideSure Cab</h4>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Your Most Trusted Travel Partner in Rajasthan
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Based at 2-CH-31, Vigyan Nagar, Kota, RideSure Cab has been setting the standard for premium taxi rentals for over three decades. Whether you need a quick local drop or a comfortable outstation journey, we provide reliable, transparent, and top-tier services.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#fleet" className="inline-block bg-secondary text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg">
                View Our Fleet
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
