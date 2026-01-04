
// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Send, Menu, X } from 'lucide-react';
import logo from "../assets/logo.jpeg"

// // ========== NAVIGATION COMPONENT ==========
// const Nav = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="w-full z-50 bg-gradient-to-r from-rose-50/95 via-pink-50/95 to-peach-50/95 backdrop-blur-lg shadow-lg border-b border-pink-200/50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex justify-between items-center h-20">
//           <div className="flex items-center space-x-3 group cursor-pointer">
//             <div className="w-14 h-14 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-pink-300/50">
//               <span className="text-white font-bold text-2xl">TL</span>
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">Taj Loban</h1>
//               <p className="text-xs text-gray-600">Premium Works</p>
//             </div>
//           </div>

//           <div className="hidden md:flex space-x-8">
//             {['Home', 'Products', 'About', 'Contact'].map((item) => (
//               <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 hover:scale-110 relative group">
//                 {item}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-400 to-pink-500 group-hover:w-full transition-all duration-300"></span>
//               </a>
//             ))}
//           </div>

//           <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
//             {isOpen ? <X className="text-pink-600" /> : <Menu className="text-pink-600" />}
//           </button>
//         </div>
//       </div>

//       {isOpen && (
//         <div className="md:hidden bg-white/95 backdrop-blur-md shadow-2xl animate-slideDown">
//           {['Home', 'Products', 'About', 'Contact'].map((item) => (
//             <a key={item} href={`#${item.toLowerCase()}`} className="block px-6 py-4 text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 hover:text-pink-600 transition-all duration-300">
//               {item}
//             </a>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };


// const Nav = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="w-full z-50 bg-gradient-to-r from-rose-50/95 via-pink-50/95 to-peach-50/95 backdrop-blur-lg shadow-lg border-b border-pink-200/50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex justify-between items-center h-20">
//           <div className="flex items-center space-x-3 group cursor-pointer">
//             <div className="w-16 h-16 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-all duration-300 shadow-pink-300/50">
//   <span className="text-white font-bold text-2xl" style={{fontFamily: 'Georgia, serif'}}>
//     <img src={logo}/>
//   </span>
// </div>

//             <div>
//               <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600" style={{fontFamily: 'Brush Script MT, cursive', letterSpacing: '0.05em'}}>
//                 Taj Lobon Works
//               </h1>
//               <p className="text-xs text-gray-600 tracking-wider" style={{fontFamily: 'Georgia, serif'}}>Bangalore</p>
//             </div>
//           </div>

//           <div className="hidden md:flex space-x-8">
//             {['Home', 'Products', 'About', 'Contact'].map((item) => (
//               <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 hover:scale-110 relative group" style={{fontFamily: 'Georgia, serif', letterSpacing: '0.05em'}}>
//                 {item}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-400 to-pink-500 group-hover:w-full transition-all duration-300"></span>
//               </a>
//             ))}
//           </div>

//           <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
//             {isOpen ? <X className="text-pink-600" /> : <Menu className="text-pink-600" />}
//           </button>
//         </div>
//       </div>

//       {isOpen && (
//         <div className="md:hidden bg-white/95 backdrop-blur-md shadow-2xl animate-slideDown">
//           {['Home', 'Products', 'About', 'Contact'].map((item) => (
//             <a key={item} href={`#${item.toLowerCase()}`} className="block px-6 py-4 text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 hover:text-pink-600 transition-all duration-300" style={{fontFamily: 'Georgia, serif', letterSpacing: '0.05em'}}>
//               {item}
//             </a>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Nav
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
// import logo from "../assets/logo.png"; // <-- make sure path is correct

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full z-50 bg-gradient-to-r from-rose-50/95 via-pink-50/95 to-peach-50/95 backdrop-blur-lg shadow-lg border-b border-pink-200/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">

          {/* Logo + Brand */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            
            {/* Circular Logo */}
            <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 shadow-xl transform group-hover:scale-110 transition-all duration-300 shadow-pink-300/50">
              <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                <img
                  src={logo}
                  alt="Taj Loban Works Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            {/* Brand Text */}
            <div>
              <h1
                className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600"
                style={{
                  fontFamily: "Brush Script MT, cursive",
                  letterSpacing: "0.05em",
                }}
              >
                Taj Lobon Works
              </h1>
              <p
                className="text-xs text-gray-600 tracking-wider"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Bangalore
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {["Home", "Products", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 hover:scale-110 relative group"
                style={{
                  fontFamily: "Georgia, serif",
                  letterSpacing: "0.05em",
                }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-400 to-pink-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? (
              <X className="text-pink-600" />
            ) : (
              <Menu className="text-pink-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-2xl animate-slideDown">
          {["Home", "Products", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block px-6 py-4 text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 hover:text-pink-600 transition-all duration-300"
              style={{
                fontFamily: "Georgia, serif",
                letterSpacing: "0.05em",
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Nav;
