import { motion } from "framer-motion";
import Button from "../../../components/common/Button";
import ApplicationSection from "../../home/sections/ApplicationSection";
import TestimonialSection from "../../home/sections/TestimonialSection";
import FAQSection from "../../home/sections/FAQSection";
import { heroAnimations } from "../animations/heroAnimations";

// Section scroll animation
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ListAplikasi() {
  return (
    <>
       <motion.div 
         className="relative min-h-screen overflow-hidden"
         variants={heroAnimations.container}
         initial="hidden"
         animate="visible"
       >
         {/* Background Image */}
         <div className="absolute inset-0 z-0 mt-4">
           <img 
             src='/svg/Vector2.png'
             alt="Background" 
             className="w-full"
           />
         </div>
         
         {/* Content */}
         <div className="relative z-10 flex items-center min-h-screen">
           <div className="container mx-auto px-4 lg:px-8">
             <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
               {/* Left Side - Text Content */}
               <motion.div 
                 className="text-white space-y-6 lg:space-y-8 pt-8 lg:pt-2"
                 variants={heroAnimations.text}
               >
                 <h1 className="text-3xl lg:text-3xl font-bold leading-tight">
                   MiJurnal menghadirkan beragam aplikasi untuk hidup, kerja, dan belajar lebih teratur dalam satu tempat.
                 </h1>
                 <p className="text-lg lg:text-xl xl:text-2xl leading-relaxed opacity-90">
                   Di MiJurnal, Anda bisa menemukan berbagai aplikasi mulai dari belajar, kerja, hingga aktivitas sehari-hari. Semua terhubung dalam satu platform agar hidup lebih teratur dan efisien.
                 </p>
                 
                 <motion.div 
                   className="pt-4"
                   variants={heroAnimations.button}
                 >
                   <Button 
                     to="/"
                     className="border-2 border-white text-white hover:bg-white hover:text-red-600 transition-all duration-300 px-8 py-3 text-lg font-medium"
                   >
                     Kembali ke Beranda
                   </Button>
                 </motion.div>
               </motion.div>
               
               {/* Right Side - Computer Images */}
               <motion.div 
                 className="relative lg:ml-auto"
                 variants={heroAnimations.image}
               >
                 <div className="relative">
                   <img 
                     src='/images/komputers.png'
                     alt="MiJurnal Applications" 
                     className="w-full h-auto max-w-lg lg:max-w-2xl mx-auto lg:mx-0 "
                   />
                 </div>
               </motion.div>
             </div>
           </div>
         </div>
       </motion.div>
      
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <ApplicationSection showViewAllButton={false} />
      </motion.div>
      
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <TestimonialSection />
      </motion.div>
      
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <FAQSection />
      </motion.div>
    </>
  );
}