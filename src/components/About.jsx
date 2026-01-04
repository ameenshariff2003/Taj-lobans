import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Send, Menu, X } from 'lucide-react';

// About Section Component
const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 animate-fadeIn">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4 tracking-wide" style={{ letterSpacing: '0.1em' }}>About Taj Loban Works</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto rounded-full shadow-lg shadow-pink-300/50"></div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-pink-200/50 p-12 transform hover:scale-105 transition-all duration-500 border border-pink-100">
          <p className="text-gray-700 text-lg leading-relaxed mb-6" style={{ letterSpacing: '0.02em' }}>
            Taj Loban Works stands as a beacon of excellence in premium craftsmanship and luxury products. With decades of experience, we've perfected the art of creating exceptional pieces that blend traditional techniques with modern innovation.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed" style={{ letterSpacing: '0.02em' }}>
            Our commitment to quality, attention to detail, and passion for perfection have made us a trusted name among discerning customers worldwide. Every product we create tells a story of dedication, artistry, and timeless elegance.
          </p>
        </div>
      </div>
    </section>
  );
};


export default About;