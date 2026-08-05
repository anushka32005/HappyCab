import React, { useState } from 'react';
import { Users, Briefcase, Settings, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Fleet = () => {
  const [activePhoneIdx, setActivePhoneIdx] = useState(null);

  const cars = [
    {
      name: "Sedan (Dzire / Etios)",
      category: "Economy",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Maruti_Suzuki_Dzire_VXi_VVT_%28front%29.JPG/1280px-Maruti_Suzuki_Dzire_VXi_VVT_%28front%29.JPG",
      passengers: 4,
      luggage: 2,
      ac: true,
      price: "₹10/km"
    },
    {
      name: "Ertiga",
      category: "SUV - 6 Seater",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Maruti_Suzuki_Ertiga%283%29.jpg/1280px-Maruti_Suzuki_Ertiga%283%29.jpg",
      passengers: 6,
      luggage: 3,
      ac: true,
      price: "₹13/km"
    },
    {
      name: "Innova Crysta",
      category: "Premium SUV",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg/1280px-Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
      passengers: 6,
      luggage: 4,
      ac: true,
      price: "₹16/km"
    },
    {
      name: "Toyota Fortuner",
      category: "Luxury SUV",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Toyota_Fortuner_White.jpg/1280px-Toyota_Fortuner_White.jpg",
      passengers: 7,
      luggage: 4,
      ac: true,
      price: "₹35/km"
    },
    {
      name: "Tempo Traveller",
      category: "Group Travel",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Force_Traveller_Luxury.jpg/1280px-Force_Traveller_Luxury.jpg",
      passengers: 12,
      luggage: 8,
      ac: true,
      price: "₹25/km"
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Our Vehicles</h4>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Choose Your Perfect Ride</h2>
          <p className="text-gray-600 text-lg">We maintain a diverse fleet of well-serviced cars to accommodate solo travelers, families, and large groups.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cars.map((car, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {car.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{car.name}</h3>
                
                <div className="grid grid-cols-2 gap-y-3 mb-6 flex-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 text-primary mr-2" />
                    {car.passengers} Seats
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Briefcase className="w-4 h-4 text-primary mr-2" />
                    {car.luggage} Bags
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Settings className="w-4 h-4 text-primary mr-2" />
                    {car.ac ? 'AC' : 'Non-AC'}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 font-bold text-primary">
                    <Check className="w-4 h-4 text-primary mr-2" />
                    Starts at {car.price}
                  </div>
                </div>

                {activePhoneIdx === idx ? (
                  <a href="tel:+918740884974" className="w-full block text-center bg-secondary hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition-colors">
                    +91 8740 884974
                  </a>
                ) : (
                  <button onClick={() => setActivePhoneIdx(idx)} className="w-full block text-center bg-secondary hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition-colors">
                    Book Now
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
