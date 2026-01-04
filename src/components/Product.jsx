
// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Send, Menu, X } from 'lucide-react';
// import i1 from "../assets/tajsing.jpeg";
// import i2 from "../assets/clasicG.jpeg";
// import i3 from "../assets/image.png";
// import i4 from "../assets/powder.jpeg";

// const Products = () => {
//   const products = [
//     { id: 1, name: 'Royal Collection A', color: 'from-rose-300 via-pink-400 to-rose-400' },
//     { id: 2, name: 'Premium Series B', color: 'from-pink-300 via-rose-400 to-pink-500' },
//     { id: 3, name: 'Elite Edition C', color: 'from-rose-400 via-pink-500 to-rose-500' },
//     { id: 4, name: 'Luxury Line D', color: 'from-pink-400 via-rose-500 to-pink-600' }
//   ];

//   return (
//     <section className="py-20 bg-gradient-to-br from-white via-rose-50 to-pink-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">Featured Items</h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto rounded-full shadow-lg shadow-pink-300/50"></div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {products.map((product, index) => (
//             <div key={product.id} className="group animate-fadeIn" style={{animationDelay: `${index * 0.1}s`}}>
//               <div className="bg-white rounded-3xl shadow-2xl shadow-pink-200/40 overflow-hidden transform group-hover:scale-105 group-hover:-rotate-1 transition-all duration-500 border border-pink-100">
//                 <div className={`h-64 bg-gradient-to-br ${product.color} relative overflow-hidden`}>
//                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent)]"></div>
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="w-32 h-32 bg-white/40 backdrop-blur-lg rounded-full animate-pulse shadow-2xl shadow-pink-300/50"></div>
//                   </div>
//                 </div>
//                 <div className="p-6 text-center">
//                   <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };


// export default Products;import React from "react";
import i1 from "../assets/tajsing.jpeg";
import i2 from "../assets/clasicG.jpeg";
import i3 from "../assets/image.png";
import i4 from "../assets/powder.jpeg";

const Products = () => {
  const products = [
    { id: 1, name: "Singapore Loban", image: i1 },
    { id: 2, name: "Cup Sambrani", image: i2 },
    { id: 3, name: "Premium Cup Sambrani", image: i3 },
    { id: 4, name: "Singapore Powder Loban", image: i4 },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-rose-950 to-amber-950 relative overflow-hidden">
      
      {/* Ambient light effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-amber-200 to-rose-300 mb-6 tracking-wider"
            style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.12em' }}
          >
            FEATURED COLLECTION
          </h2>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto"></div>
          <p className="text-rose-200/70 mt-6 text-sm sm:text-base tracking-widest uppercase" style={{ letterSpacing: '0.2em' }}>
            Exquisite Luxury
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group animate-fadeIn"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden transform transition-all duration-700 hover:scale-105 hover:-translate-y-2 border border-white/20 shadow-2xl hover:shadow-rose-500/30">

                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>

                {/* Image Area */}
                <div className="h-56 sm:h-64 lg:h-72 bg-gradient-to-br from-rose-900/30 to-amber-900/30 flex items-center justify-center p-6 sm:p-8 relative overflow-hidden">
                  
                  {/* Radial glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,207,232,0.15),transparent_70%)] group-hover:bg-[radial-gradient(circle_at_50%_50%,rgba(251,207,232,0.25),transparent_70%)] transition-all duration-700"></div>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain relative z-10 transition-all duration-700 group-hover:scale-110 drop-shadow-2xl"
                  />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-rose-400/40 rounded-tl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-400/40 rounded-br-2xl"></div>
                </div>

                {/* Name section */}
                <div className="p-6 text-center relative">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent"></div>
                  
                  <h3 
                    className="text-lg sm:text-xl font-semibold text-rose-100 tracking-wide group-hover:text-rose-200 transition-colors duration-300"
                    style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.08em' }}
                  >
                    {product.name}
                  </h3>
                  
                  {/* Decorative underline */}
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-3 group-hover:w-20 transition-all duration-500"></div>
                </div>

                {/* Premium badge */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-gradient-to-br from-rose-500/80 to-amber-500/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/30 shadow-lg" style={{ letterSpacing: '0.1em' }}>
                    PREMIUM
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;