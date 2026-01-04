import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Phone, Facebook, Instagram, Twitter, Mail, Send, Menu, X } from 'lucide-react';

const Fotter = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950 text-white py-20 relative overflow-hidden">
      
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-500/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-4 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-purple-500 rounded-2xl blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-rose-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
                  <span className="text-white font-bold text-2xl" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.05em' }}>TL</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-wide" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.08em' }}>TAJ LOBAN</h3>
                <p className="text-sm text-rose-300/70 tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>Premium Works</p>
              </div>
            </div>
            <p className="text-rose-200/60 leading-relaxed" style={{ letterSpacing: '0.02em' }}>Crafting excellence, delivering luxury through timeless artistry and dedication.</p>
            
            {/* Decorative line */}
            <div className="w-24 h-0.5 bg-gradient-to-r from-rose-400 to-transparent mt-6"></div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-rose-200 tracking-wider" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.1em' }}>QUICK LINKS</h4>
            <ul className="space-y-3">
              {['Home', 'Products', 'About', 'Contact'].map((item) => (
                <li key={item} className="group">
                  <a href={`#${item.toLowerCase()}`} className="text-rose-200/70 hover:text-rose-300 transition-all duration-300 flex items-center space-x-2">
                    <span className="w-0 group-hover:w-2 h-px bg-rose-400 transition-all duration-300"></span>
                    <span style={{ letterSpacing: '0.05em' }}>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-rose-200 tracking-wider" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.1em' }}>SERVICES</h4>
            <ul className="space-y-3">
              {['Custom Orders', 'Wholesale', 'Shipping'].map((item) => (
                <li key={item} className="group">
                  <a href="#" className="text-rose-200/70 hover:text-rose-300 transition-all duration-300 flex items-center space-x-2">
                    <span className="w-0 group-hover:w-2 h-px bg-rose-400 transition-all duration-300"></span>
                    <span style={{ letterSpacing: '0.05em' }}>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-rose-200 tracking-wider" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.1em' }}>FOLLOW US</h4>
            <div className="flex space-x-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
              ].map(({ Icon, label }, i) => (
                <a 
                  key={i} 
                  href="https://www.instagram.com/tajlobanworks.bengaluru_?igsh=eWF4a3JpcDhwcDlx" 
                  aria-label={label}
                  className="group relative w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-500 transform hover:scale-110 border border-white/20 hover:border-rose-400/50"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-70 blur-md transition-opacity duration-500"></div>
                  
                  {/* Icon */}
                  <Icon size={20} className="relative z-10 text-rose-200/70 group-hover:text-white transition-colors duration-300" />
                </a>
              ))}
            </div>
            
            {/* Additional info */}
            <p className="text-rose-200/50 text-sm mt-6 tracking-wide" style={{ letterSpacing: '0.05em' }}>
              Stay connected for exclusive updates
            </p>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="relative mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-rose-400 rounded-full shadow-lg shadow-rose-400/50"></div>
        </div>

        {/* Copyright Section */}
        <div className="text-center">
          <p className="text-rose-200/60 text-sm sm:text-base tracking-wide" style={{ letterSpacing: '0.05em' }}>
            &copy; 2026 Taj Loban Works. All rights reserved.
          </p>
          <p className="text-rose-300/40 text-xs mt-2 tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>
            Made with passion & precision
          </p>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-rose-400/20 rounded-bl-3xl pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-purple-400/20 rounded-tr-3xl pointer-events-none"></div>
      </div>
    </footer>
  );
};

export default Fotter;