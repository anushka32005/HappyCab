import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Reviews = () => {
  const reviews = [
    {
      name: "Rahul Sharma",
      date: "2 weeks ago",
      text: "Booked an Innova for a family trip to Udaipur. The car was very clean, and the driver was professional and knew all the routes. Highly recommended in Kota!",
      rating: 5
    },
    {
      name: "Priya Singh",
      date: "1 month ago",
      text: "Very reliable taxi service. I used their cab for a late-night airport drop to Jaipur. The driver arrived 15 mins early and drove safely.",
      rating: 5
    },
    {
      name: "Amit Patel",
      date: "3 months ago",
      text: "Affordable pricing compared to others in Vigyan Nagar. The sedan was in good condition with proper AC working. Will book again.",
      rating: 4
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h4 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Testimonials</h4>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">What Our Customers Say</h2>
            <p className="text-gray-300 text-lg">Don't just take our word for it. Read reviews from our satisfied customers over the past 32 years.</p>
          </div>
          
          <div className="mt-8 md:mt-0 flex flex-col items-center md:items-end">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-4xl font-black text-white">4.5</span>
              <div className="flex text-accent">
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star fill="currentColor" size={24} />
                <Star size={24} className="text-gray-400" />
              </div>
            </div>
            <p className="text-gray-400 font-medium">Based on 154+ Ratings</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 text-gray-600 w-12 h-12 opacity-50" />
              
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-600"} size={18} />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 relative z-10">"{review.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-sm text-gray-400">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all">
            Write a Review
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
