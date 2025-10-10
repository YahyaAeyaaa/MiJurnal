// import React from 'react';
// import Button from '../../../components/common/Button';

// const FeatureCard = ({ 
//   title, 
//   description, 
//   icon, 
//   buttonText,
//   buttonColor,
//   linkRoute,
//   reverse = false,
//   phoneImage1,
//   phoneImage2
// }) => {
//   return (
//     <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 my-16 ${reverse ? "md:flex-row-reverse" : ""}`}>
//       {/* Content Section */}
//       <div className={`w-full md:w-1/2 ${reverse ? "md:text-right" : "md:text-left"} text-center`}>
//         <div className="space-y-6">
//           <h3 className="text-2xl md:text-4xl font-bold text-gray-900">
//             Fitur MiJurnal Jurnal Mengajar <span style={{ color: buttonColor }}>{title}</span>
//           </h3>
          
//           <p className="text-lg text-gray-700 leading-relaxed">
//             {description}
//           </p>
          
//           <div className="flex justify-center md:justify-start">
//             <Button
//               to={linkRoute}
//               className="px-8 py-4 text-lg font-semibold rounded-2xl text-white transition-all duration-300 hover:scale-105"
//               style={{ backgroundColor: buttonColor }}
//             >
//               {buttonText}
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Visual Section */}
//       <div className="w-full md:w-1/2 relative flex justify-center">
//         <div className="relative">
//           {/* Background Ellipse */}
//           <img
//             src="/images/backgrounds/Ellipse1.png"
//             alt="Background Shape"
//             className={`w-80 md:w-[500px] relative z-0 ${reverse ? "scale-x-[-1]" : ""}`}
//           />
          
//           {/* White Card Container */}
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white rounded-2xl p-6 shadow-lg">
//             {/* Phone Images */}
//             <div className="flex gap-4 items-center">
//               <img
//                 src={phoneImage1}
//                 alt={title}
//                 className="w-24 md:w-32 drop-shadow-lg"
//               />
//               <img
//                 src={phoneImage2}
//                 alt={title}
//                 className="w-24 md:w-32 drop-shadow-lg"
//               />
//             </div>
//           </div>
          
//           {/* Feature Badge */}
//           <div 
//             className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-lg text-white font-semibold text-sm flex items-center gap-2"
//             style={{ backgroundColor: buttonColor }}
//           >
//             <span className="text-lg">{icon}</span>
//             {title}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FeatureCard;
