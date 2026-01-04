// import React from "react";
// import i1 from "../assets/clasicR.jpeg";
// import i2 from "../assets/Taj&5.jpeg";
// import i3 from "../assets/five.jpeg";

// const BestProd = () => {
//   const specials = [
//     { id: 1, name: "Clasic Cup Sambrani", tag: "NEW", image: i1 },
//     { id: 2, name: "Taj's 5 Star", tag: "EXCLUSIVE", image: i2 },
//     { id: 3, name: "Taj's Swan Brand", tag: "RARE", image: i3 },
//   ];

//   return (
//     <section className="py-20 bg-gradient-to-br from-rose-900 via-pink-900 to-rose-800 relative overflow-hidden">
      
//       {/* background glow */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,192,203,0.15),transparent)] pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10">

//         {/* Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent mb-4">
//             Special Collection
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full shadow-lg shadow-pink-400/50"></div>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {specials.map((product, index) => (
//             <div
//               key={product.id}
//               className="animate-fadeIn"
//               style={{ animationDelay: `${index * 0.15}s` }}
//             >
//               <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl shadow-pink-500/30 overflow-hidden transform hover:scale-105 transition-all duration-500 border border-pink-300/30">

//                 {/* Image Section */}
//                 <div className="relative h-80 bg-black/20 flex items-center justify-center p-6">

//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="max-w-full max-h-full object-contain rounded-2xl shadow-xl"
//                   />

//                   {/* Tag */}
//                   <div className="absolute top-4 right-4">
//                     <span className="px-4 py-2 bg-white/90 backdrop-blur-md text-gray-900 rounded-full text-sm font-bold shadow-lg">
//                       {product.tag}
//                     </span>
//                   </div>

//                   {/* Soft glow */}
//                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,182,193,0.25),transparent)] pointer-events-none"></div>
//                 </div>

//                 {/* Title */}
//                 <div className="p-8 text-center">
//                   <h3 className="text-2xl font-bold text-white">
//                     {product.name}
//                   </h3>
//                 </div>

//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default BestProd;
import React from "react";
import i1 from "../assets/clasicR.jpeg";
import i2 from "../assets/Taj&5.jpeg";
import i3 from "../assets/five.jpeg";

const BestProd = () => {
  const specials = [
    { id: 1, name: "Clasic Cup Sambrani", tag: "NEW", image: i1 },
    { id: 2, name: "Taj's 5 Star", tag: "EXCLUSIVE", image: i2 },
    { id: 3, name: "Taj's Swan Brand", tag: "RARE", image: i3 },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950 relative overflow-hidden">
      
      {/* Ambient light effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-rose-500/15 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-pink-400/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-rose-300/60 text-xs sm:text-sm tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif" }}>
            Curated Selection
          </p>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-purple-200 to-pink-200 mb-6 tracking-wider"
            style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.12em' }}
          >
            SPECIAL COLLECTION
          </h2>
          <div className="w-40 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-4"></div>
          <p className="text-rose-200/50 text-sm tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>
            Limited Edition
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {specials.map((product, index) => (
            <div
              key={product.id}
              className="group animate-fadeIn"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl overflow-hidden transform transition-all duration-700 hover:scale-[1.03] hover:-translate-y-3 border border-white/20 shadow-2xl hover:shadow-purple-500/40">

                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>

                {/* Image Section */}
                <div className="relative h-72 sm:h-80 lg:h-96 bg-gradient-to-br from-purple-900/40 via-rose-900/30 to-pink-900/40 flex items-center justify-center p-6 sm:p-8 overflow-hidden">

                  {/* Animated radial glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.2),transparent_70%)] group-hover:bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.35),transparent_70%)] transition-all duration-700"></div>
                  
                  {/* Rotating subtle border glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 via-transparent to-purple-500/20 animate-pulse"></div>
                  </div>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain relative z-10 transition-all duration-700 group-hover:scale-110 drop-shadow-2xl filter group-hover:brightness-110"
                  />

                  {/* Premium Tag */}
                  <div className="absolute top-6 right-6 z-20">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-purple-500 blur-md opacity-70"></div>
                      <span 
                        className="relative px-4 py-2 bg-gradient-to-r from-rose-500/95 to-purple-500/95 backdrop-blur-sm text-white rounded-full text-xs font-bold shadow-2xl border border-white/30 tracking-wider"
                        style={{ letterSpacing: '0.1em' }}
                      >
                        {product.tag}
                      </span>
                    </div>
                  </div>

                  {/* Corner decorative elements */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-rose-400/30 rounded-tl-3xl transition-all duration-500 group-hover:border-rose-400/60"></div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-purple-400/30 rounded-br-3xl transition-all duration-500 group-hover:border-purple-400/60"></div>
                  
                  {/* Small accent dots */}
                  <div className="absolute top-8 left-8 w-2 h-2 bg-rose-400/40 rounded-full group-hover:bg-rose-400/70 transition-colors duration-500"></div>
                  <div className="absolute bottom-8 right-8 w-2 h-2 bg-purple-400/40 rounded-full group-hover:bg-purple-400/70 transition-colors duration-500"></div>
                </div>

                {/* Title Section */}
                <div className="p-8 text-center relative">
                  {/* Top divider line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent"></div>
                  
                  <h3 
                    className="text-xl sm:text-2xl font-semibold text-rose-100 tracking-wide group-hover:text-white transition-colors duration-300"
                    style={{ fontFamily: "'Didot', 'Bodoni MT', 'Playfair Display', serif", letterSpacing: '0.08em' }}
                  >
                    {product.name}
                  </h3>
                  
                  {/* Decorative underline */}
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto mt-4 group-hover:w-24 transition-all duration-500"></div>
                  
                  {/* Explore text (appears on hover) */}
                  <p className="text-rose-300/0 group-hover:text-rose-300/80 text-sm mt-4 transition-all duration-500 tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>
                    Discover
                  </p>
                </div>

                {/* Bottom glow effect */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500/0 via-purple-500/50 to-rose-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BestProd;