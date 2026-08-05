import React from 'react';
import { Map, Plane, Compass, Building, Calendar, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: "Kota to Jaipur Drop",
      description: "Special rate: ₹3,500 onwards/day. Comfortable, safe, and timely drops.",
      icon: <Compass className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Airport Transfers",
      description: "Punctual pickup and drop-off to Jaipur International Airport.",
      icon: <Plane className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Local City Tours",
      description: "Explore Kota's famous coaching areas, Seven Wonders, and Jagmandir.",
      icon: <Map className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "One Way Cab",
      description: "Cost-effective one-way drops to major cities across Rajasthan.",
      icon: <Building className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1532939163844-547f958e91b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Wedding Car Rental",
      description: "Luxury cars for your special day with professional chauffeurs.",
      icon: <Star className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Corporate Booking",
      description: "Reliable transportation solutions for business professionals and events.",
      icon: <Calendar className="w-10 h-10 text-white" />,
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">What We Offer</h4>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Premium Taxi Services</h2>
          <p className="text-gray-600 text-lg">From quick local drops to luxurious wedding rentals, we provide a wide range of travel solutions tailored for you.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer h-80"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/60 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300">
                <div className="bg-primary w-14 h-14 rounded-full flex items-center justify-center mb-4 transform -translate-y-4 shadow-lg group-hover:-translate-y-6 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
