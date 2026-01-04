import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = '917795394322';
    const message = encodeURIComponent('Hello! I would like to inquire about your products.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Main Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:shadow-rose-400/50 transform hover:scale-110 transition-all duration-500 border-2 border-white/30"
        style={{
          background: 'linear-gradient(135deg, #FFB6A3 0%, #FFDAB9 50%, #FFE5CC 100%)'
        }}
      >
        {/* Glow effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(135deg, #FFB6A3 0%, #FFDAB9 50%, #FFE5CC 100%)'
          }}
        />
        
        {/* Pulse animation */}
        <div 
          className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{
            background: 'linear-gradient(135deg, #FFB6A3 0%, #FFDAB9 50%, #FFE5CC 100%)'
          }}
        />

        {/* Icon */}
        <MessageCircle 
          size={32} 
          className="relative z-10 text-white drop-shadow-lg"
          fill="white"
        />

        {/* Tooltip */}
        <div 
          className={`absolute right-full mr-4 whitespace-nowrap transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
          }`}
        >
          <div 
            className="bg-gradient-to-r from-rose-50 to-peach-50 backdrop-blur-xl px-6 py-3 rounded-2xl shadow-xl border border-rose-200/50"
            style={{
              fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif",
              letterSpacing: '0.05em'
            }}
          >
            <p className="text-rose-900 font-semibold">Chat with us on WhatsApp</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2">
              <div 
                className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8"
                style={{ borderLeftColor: '#FFE5CC' }}
              />
            </div>
          </div>
        </div>
      </button>

      {/* Decorative particles */}
      {isHovered && (
        <>
          <div 
            className="absolute top-0 right-0 w-3 h-3 rounded-full animate-bounce"
            style={{ 
              background: '#FFB6A3',
              animationDelay: '0s',
              animationDuration: '1s'
            }}
          />
          <div 
            className="absolute bottom-0 left-0 w-2 h-2 rounded-full animate-bounce"
            style={{ 
              background: '#FFDAB9',
              animationDelay: '0.2s',
              animationDuration: '1.2s'
            }}
          />
          <div 
            className="absolute top-1/2 left-0 w-2.5 h-2.5 rounded-full animate-bounce"
            style={{ 
              background: '#FFE5CC',
              animationDelay: '0.4s',
              animationDuration: '0.9s'
            }}
          />
        </>
      )}
    </div>
  );
};

export default Hero;