
import React, { useState } from 'react';
import { Star, Settings, Image, LayoutGrid, BookOpen, PhoneCall, MessageCircle, Navigation, Share2 } from 'lucide-react';

const QuickLinks = () => {
  const [showPhone, setShowPhone] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'RideSure Cab',
        text: 'Best taxi service in Kota, Rajasthan.',
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert('Sharing is not supported on this browser.');
    }
  };

  const links = [
    { name: 'Review', icon: <Star size={24} />, href: '#reviews', color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { name: 'Service', icon: <Settings size={24} />, href: '#services', color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Photo', icon: <Image size={24} />, href: '#fleet', color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Overview', icon: <LayoutGrid size={24} />, href: '#about', color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { name: 'Catalogue', icon: <BookOpen size={24} />, href: '#fleet', color: 'text-orange-500', bg: 'bg-orange-50' },
    { 
      name: showPhone ? '+91 8740 884974' : 'Call Now', 
      icon: <PhoneCall size={24} />, 
      ...(showPhone ? { href: 'tel:+919773860537' } : { onClick: () => setShowPhone(true) }),
      color: 'text-green-500', 
      bg: 'bg-green-50' 
    },
    { name: 'WhatsApp', icon: <MessageCircle size={24} />, href: 'https://wa.me/919773860537', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { name: 'Direction', icon: <Navigation size={24} />, href: 'https://maps.google.com/?q=2-CH-31,+Vigyan+Nagar,+Kota,+Rajasthan', color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'Share', icon: <Share2 size={24} />, onClick: handleShare, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  ];

  return (
    <section className="py-8 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto pb-4 hide-scrollbar gap-4 md:justify-center">
          {links.map((link, index) => {
            const content = (
              <div className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${link.bg} ${link.color} shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300`}>
                  {link.icon}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors text-center">
                  {link.name}
                </span>
              </div>
            );

            if (link.onClick) {
              return (
                <button key={index} onClick={link.onClick} className="focus:outline-none flex-shrink-0">
                  {content}
                </button>
              );
            }

            return (
              <a key={index} href={link.href} target={link.name === 'WhatsApp' || link.name === 'Direction' ? '_blank' : '_self'} rel="noreferrer" className="flex-shrink-0">
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
