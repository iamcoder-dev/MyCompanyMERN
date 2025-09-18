// import React from 'react';

// const Hero = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-white relative overflow-hidden">
//       {/* Background Pattern */}
//       <div 
//         className="fixed inset-0 -z-10 opacity-5"
//         style={{
//           backgroundColor: '#ffffff',
//           backgroundImage: `radial-gradient(#3b82f6 0.5px, transparent 0.5px), radial-gradient(#3b82f6 0.5px, #ffffff 0.5px)`,
//           backgroundSize: '20px 20px',
//           backgroundPosition: '0 0, 10px 10px'
//         }}
//       ></div>
      
//       {/* Main Content */}
//       <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-12">
//         {/* Text Content */}
//         <div className="w-full lg:w-1/2 flex flex-col items-start">
//           <header className="text-4xl md:text-5xl font-bold text-blue-600 mb-6 leading-tight">
//             "Smart Technology. Human-Centered Design."
//           </header>
          
//           <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
//             "Bheema Infotech delivers software that is not only powerful but intuitive, helping businesses connect better with their customers and teams."
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 mb-12">
//             <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
//               <span>Build With Us</span>
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//               </svg>
//             </button>
//             <button className="bg-white hover:bg-gray-100 text-blue-600 border-2 border-blue-600 font-semibold py-3 px-8 rounded-lg shadow-sm transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
//               <span>Our Work</span>
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
//                 <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
//               </svg>
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
//             <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
//               <div className="text-3xl text-blue-600 mb-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <p className="font-bold text-lg">10+ Years</p>
//               <p className="text-gray-600">Of Experience</p>
//             </div>
//             <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
//               <div className="text-3xl text-blue-600 mb-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <p className="font-bold text-lg">50+ Projects</p>
//               <p className="text-gray-600">Successful Delivery</p>
//             </div>
//             <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
//               <div className="text-3xl text-blue-600 mb-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <p className="font-bold text-lg">Global</p>
//               <p className="text-gray-600">Trusted Clients</p>
//             </div>
//           </div>
//         </div>
        
//         {/* Feature Icons Section */}
//         <div className="w-full lg:w-2/5">
//           <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-8 shadow-xl border border-gray-100">
//             <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">Our Expertise</h3>
            
//             <div className="grid grid-cols-2 gap-6">
//               <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
//                 <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2 text-center">Web Development</h4>
//                 <p className="text-gray-600 text-sm text-center">Responsive, modern web applications</p>
//               </div>
              
//               <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
//                 <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
//                     <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
//                   </svg>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2 text-center">AI Solutions</h4>
//                 <p className="text-gray-600 text-sm text-center">Intelligent systems that learn</p>
//               </div>
              
//               <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
//                 <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2 text-center">Mobile Apps</h4>
//                 <p className="text-gray-600 text-sm text-center">Native and cross-platform apps</p>
//               </div>
              
//               <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg">
//                 <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
//                     <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
//                   </svg>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2 text-center">Cloud Services</h4>
//                 <p className="text-gray-600 text-sm text-center">Scalable cloud infrastructure</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;

import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import HeroImage from "../assets/tail.png"; // Add your image here

const HeroSection = () => {
  const features = [
    {
      title: "10+ Years",
      subtitle: "Of Experience",
      icon: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z",
    },
    {
      title: "50+ Projects",
      subtitle: "Successful Delivery",
      icon: "M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z",
    },
    {
      title: "Global",
      subtitle: "Trusted Clients",
      icon: "M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z",
    },
  ];

  const expertise = [
    {
      title: "Web Development",
      subtitle: "Responsive, modern web applications",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      icon: "M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633z",
    },
    {
      title: "AI Solutions",
      subtitle: "Intelligent systems that learn",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-500",
      icon: "M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0z",
    },
    {
      title: "Mobile Apps",
      subtitle: "Native and cross-platform apps",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      icon: "M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z",
    },
    {
      title: "Cloud Services",
      subtitle: "Scalable cloud infrastructure",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-500",
      icon: "M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z",
    },
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-orange-50 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-90"
        style={{ backgroundImage: `url(${HeroImage})` }}
      ></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(59,130,246,0.1) 0.5px,transparent 0.5px)] bg-[length:20px_20px] animate-spin-slow"></div>

      {/* Content */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12">
        
        {/* Left Section */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 mb-6 leading-tight"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Smart Technology. Human-Centered Design.
          </motion.h1>
          <motion.p
            className="text-gray-700 text-lg md:text-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Bheema Infotech delivers software that is not only powerful but intuitive, helping businesses connect better with their customers and teams.
          </motion.p>

          {/* Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4 mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 25px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-400 to-orange-500 text-white font-semibold py-3 px-8 rounded-xl shadow-lg flex items-center gap-2"
            >
              Build With Us
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white hover:bg-gray-100 text-blue-600 border-2 border-blue-600 font-semibold py-3 px-8 rounded-xl shadow-md flex items-center gap-2"
            >
              Our Work
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
            {features.map((card, idx) => (
              <Tilt key={idx} options={{ max: 15, scale: 1.05 }}>
                <motion.div
                  className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg"
                  whileHover={{ y: -5, scale: 1.03, boxShadow: "0px 15px 25px rgba(0,0,0,0.2)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-3xl text-blue-600 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d={card.icon} clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="font-bold text-lg">{card.title}</p>
                  <p className="text-gray-600">{card.subtitle}</p>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* Right Section: Expertise Cards */}
        <div className="w-full lg:w-2/5">
          <motion.div
            className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-8 shadow-xl border border-gray-100"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">Our Expertise</h3>
            <div className="grid grid-cols-2 gap-6">
              {expertise.map((ex, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg"
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${ex.iconBg}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${ex.iconColor}`} viewBox="0 0 20 20" fill="currentColor">
                      <path d={ex.icon} />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-center">{ex.title}</h4>
                  <p className="text-gray-600 text-sm text-center">{ex.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
