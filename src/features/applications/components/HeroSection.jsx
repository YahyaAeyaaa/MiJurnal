import React from 'react';
import Button from '../../../components/common/Button';
import { motion } from 'framer-motion';
import { heroAnimations } from '../animations/heroAnimations';

const HeroSection = ({
  title,
  highlightText,
  description,
  primaryButtonText = "Jelajahi Aplikasi",
  primaryButtonColor = "#E45E14",
  showGooglePlayButton = true,
  backgroundImages = []
}) => {
  // Menggunakan animasi dari file terpisah
  const containerVariants = heroAnimations.container;
  const itemVariants = heroAnimations.text;
  const imageVariants = heroAnimations.image;

  return (
    <div className='bg-white w-full min-h-[400px] sm:min-h-[500px] md:min-h-[681px] relative overflow-hidden'>
      {/* Background Blur */}
      <div className='absolute w-full h-[230px] bg-red-200/60 blur-xl' />
      
      {/* Content */}
      <motion.div 
        className='relative z-10 flex items-center h-full px-4 sm:px-6 md:px-12 lg:px-16 py-8 sm:py-12 md:py-16'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className='flex-1 max-w-2xl'>
          <motion.h1 
            className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6 leading-tight mt-2 sm:mt-3 md:mt-5'
            variants={itemVariants}
          >
            {title}{' '}
            {highlightText && (
              <>
                <span className='text-[#CA2323]'>Mi</span>
                <span className='text-[#E45E14]'>Jurnal</span>
              </>
            )}
          </motion.h1>
          
          <motion.p 
            className='text-sm sm:text-base md:text-lg text-gray-700 mb-4 sm:mb-6 md:mb-8 leading-relaxed'
            variants={itemVariants}
          >
            {description}
          </motion.p>
          
          <motion.div 
            className='flex flex-col sm:flex-row gap-3 sm:gap-4'
            variants={itemVariants}
          >
            <Button 
              className='text-white px-5 sm:px-6 md:px-8 rounded-xl font-semibold hover:opacity-90 transition-colors text-sm sm:text-base'
              style={{ backgroundColor: primaryButtonColor }}
            >
              {primaryButtonText}
            </Button>
            
            {showGooglePlayButton && (
              <Button 
                className='bg-white border-2 border-orange-500 rounded-xl px-3 sm:px-4 md:px-6 font-semibold hover:bg-orange-50 transition-colors flex items-center gap-2 justify-center text-sm sm:text-base'
              >
                <img src="/images/backgrounds/google-play.png" alt="Google Play" className='w-5 h-5 sm:w-6 sm:h-6'/>
                <div>
                  <p className='text-xs'>DAPATKAN DI</p>
                  <p className='font-extrabold text-xs sm:text-sm md:text-md'>Google Play</p>
                </div>
              </Button>
            )}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Background Images */}
      {backgroundImages.map((img, index) => (
        <motion.img 
          key={index}
          src={img.src}
          alt={img.alt || "Background"}
          className={img.className}
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: index * 0.1 }}
        />
      ))}
    </div>
  );
};

export default HeroSection;