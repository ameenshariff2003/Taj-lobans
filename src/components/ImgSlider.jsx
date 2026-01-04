// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, Star, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Menu, X } from 'lucide-react';
// import i1 from "../assets/tajsing.jpeg"
// import i2 from "../assets/clasicG.jpeg"
// import i3 from "../assets/image.png"
// import i4 from "../assets/powder.jpeg"
// import i5 from "../assets/3in1.jpeg"
// // Navbar Component


// // Image Slider Component
// const ImgSlider = () => {
//   const [current, setCurrent] = useState(0);
  
//   const slides = [
//     { id: 1, bg: i1, title: 'Premium Luxury Collection', subtitle: 'Experience Excellence' },
//     { id: 2, bg: i2, title: 'Crafted with Perfection', subtitle: 'Unmatched Quality' },
//     { id: 3, bg: i3, title: 'Elegant Designs', subtitle: 'Timeless Beauty' },
//     { id: 4, bg: i4, title: 'Crafted with Perfection', subtitle: 'Unmatched Quality' },
//     { id: 5, bg: i5, title: 'Crafted with Perfection', subtitle: 'Unmatched Quality' },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);

//   const next = () => setCurrent((current + 1) % slides.length);
//   const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

//   return (
//     <div className="relative h-screen md:h-screen h-[50vh] overflow-hidden">
//       {slides.map((slide, index) => (
//         <div
//           key={slide.id}
//           className={`absolute inset-0 transition-all duration-1000 ${index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
//         >
//           <div className={`w-full h-full bg-gradient-to-br ${slide.bg} flex items-center justify-center relative overflow-hidden`}>
//             <div className="absolute inset-0 bg-black/10"></div>
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]"></div>
//           </div>
//         </div>
//       ))}

//       <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-md p-4 rounded-full hover:bg-white/50 transition-all duration-300 transform hover:scale-110 z-20">
//         <ChevronLeft className="text-white" size={32} />
//       </button>
//       <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-md p-4 rounded-full hover:bg-white/50 transition-all duration-300 transform hover:scale-110 z-20">
//         <ChevronRight className="text-white" size={32} />
//       </button>

//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${index === current ? 'bg-white w-12' : 'bg-white/50'}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };


// export default ImgSlider;


// import React, { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// import i1 from "../assets/tajsing.jpeg";
// import i2 from "../assets/clasicG.jpeg";
// import i3 from "../assets/image.png";
// import i4 from "../assets/powder.jpeg";
// import i5 from "../assets/3in1.jpeg";

// const ImgSlider = () => {
//   const [current, setCurrent] = useState(0);

//   const slides = [i1, i2, i3, i4, i5];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   const next = () => setCurrent((prev) => (prev + 1) % slides.length);
//   const prev = () =>
//     setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

//   return (
//     <div className="relative w-full h-[55vh] md:h-screen overflow-hidden bg-rose-100">

//       {/* Slides */}
//       {slides.map((img, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 transition-opacity duration-700 ${
//             index === current ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
//             <img
//               src={img}
//               alt={`slide-${index}`}
//               className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl shadow-pink-300/50"
//             />
//           </div>
//         </div>
//       ))}

//       {/* Left Button */}
//       <button
//         onClick={prev}
//         className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-rose-500/80 backdrop-blur-md text-white p-3 md:p-4 rounded-full hover:bg-rose-600 transition-all duration-300 hover:scale-110 shadow-xl shadow-pink-400/50"
//       >
//         <ChevronLeft size={28} />
//       </button>

//       {/* Right Button */}
//       <button
//         onClick={next}
//         className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-rose-500/80 backdrop-blur-md text-white p-3 md:p-4 rounded-full hover:bg-rose-600 transition-all duration-300 hover:scale-110 shadow-xl shadow-pink-400/50"
//       >
//         <ChevronRight size={28} />
//       </button>

//       {/* Dots */}
//       <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
//         {slides.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setCurrent(i)}
//             className={`h-2 md:h-3 rounded-full transition-all duration-300 ${
//               current === i
//                 ? "w-8 md:w-12 bg-rose-500"
//                 : "w-2 md:w-3 bg-white/60"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ImgSlider;

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import i1 from "../assets/tajsing.jpeg";
import i2 from "../assets/clasicG.jpeg";
import i3 from "../assets/image.png";
import i4 from "../assets/powder.jpeg";
import i5 from "../assets/3in1.jpeg";

const ImgSlider = () => {
  const [current, setCurrent] = useState(0);

  const slides = [i1, i2, i3, i4, i5];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-[55vh] md:h-screen overflow-hidden bg-gradient-to-br from-amber-900 via-rose-900 to-purple-900">
      
      {/* Darker peach gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-800/80 via-rose-800/70 to-amber-900/80" />
      
      {/* Smoky effect with visible orbs */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large smoke orbs */}
        <div className="absolute top-10 left-20 w-[500px] h-[500px] bg-amber-400/40 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-rose-400/50 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-orange-300/35 rounded-full blur-[90px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-peach-300/40 rounded-full blur-[110px] animate-pulse" 
             style={{ animationDelay: '1s', animationDuration: '3s' }} />
        
        {/* Light spots */}
        <div className="absolute top-1/4 left-1/2 w-[200px] h-[200px] bg-yellow-200/60 rounded-full blur-[60px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[250px] h-[250px] bg-amber-200/50 rounded-full blur-[70px]" />
      </div>

      {/* Slides */}
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
            <img
              src={img}
              alt={`slide-${index}`}
              className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl shadow-pink-300/50 relative z-10"
            />
          </div>
        </div>
      ))}

      {/* Left Button */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md text-white p-3 md:p-4 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-110 shadow-xl border border-white/30"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Button */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md text-white p-3 md:p-4 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-110 shadow-xl border border-white/30"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 md:h-3 rounded-full transition-all duration-300 ${
              current === i
                ? "w-8 md:w-12 bg-rose-500"
                : "w-2 md:w-3 bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImgSlider;