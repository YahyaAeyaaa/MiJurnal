import React, { useState, useEffect } from 'react';
import Button from '../../../components/common/Button';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';
import { featureCardAnimations } from '../animations/featureCardAnimations';
import { FEATURE_CARD_CONSTANTS } from '../constants/featureCardConstants';

const FeatureCard = ({ 
  // Data dari backend
  title,                    // "Daftar Kelas"
  description,              // Deskripsi fitur
  appName = FEATURE_CARD_CONSTANTS.DEFAULT_APP_NAME,
  appNameColor = FEATURE_CARD_CONSTANTS.DEFAULT_APP_COLOR,
  backgroundColor,          // Warna background circle dari BE
  phoneImage = FEATURE_CARD_CONSTANTS.DEFAULT_PHONE_IMAGE,
  circleIcon,               // Icon lingkaran dari BE
  circleIconText,           // Text di dalam circle icon
  buttonText = FEATURE_CARD_CONSTANTS.DEFAULT_BUTTON_TEXT,
  buttonColor,
  linkRoute,
  reverse = false
}) => {
  const [badgePosition, setBadgePosition] = useState(FEATURE_CARD_CONSTANTS.BADGE_POSITIONS[0]);

  useEffect(() => {
    // Random position saat component mount
    const randomIndex = Math.floor(Math.random() * FEATURE_CARD_CONSTANTS.BADGE_POSITIONS.length);
    setBadgePosition(FEATURE_CARD_CONSTANTS.BADGE_POSITIONS[randomIndex]);
  }, []);

  // Get icon component from Lucide
  const IconComponent = circleIcon && LucideIcons[circleIcon] ? LucideIcons[circleIcon] : null;

  // Animation variants
    // Menggunakan animasi dari file terpisah
    const containerVariants = featureCardAnimations.container;
    const imageVariants = reverse ? featureCardAnimations.imageReverse : featureCardAnimations.image;
    const textVariants = reverse ? featureCardAnimations.textReverse : featureCardAnimations.text;

  return (
    <motion.div 
      className={`w-full min-h-screen bg-white p-8 flex items-start justify-between overflow-hidden ${reverse ? "flex-row-reverse" : ""}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      
      {/* Left Section - Circle & Phone Mockup */}
      <motion.div 
        className="relative w-96 h-96"
        variants={imageVariants}
      >
        {/* Background Circle - warna dari backend */}
        <div 
          className="rounded-full shadow-2xl"
          style={{ 
            width: FEATURE_CARD_CONSTANTS.DIMENSIONS.circle,
            height: FEATURE_CARD_CONSTANTS.DIMENSIONS.circle,
            backgroundColor: backgroundColor 
          }}
        >
          {/* Pink Card Container */}
          <div 
            className="absolute bg-white rounded-xl shadow-lg p-4 flex items-center justify-center"
            style={{
              top: '35%',
              left: reverse ? '0%' : '100%',
              transform: 'translate(-50%, -50%)',
              width: FEATURE_CARD_CONSTANTS.DIMENSIONS.pinkCard.width,
              height: FEATURE_CARD_CONSTANTS.DIMENSIONS.pinkCard.height,
              backgroundColor: FEATURE_CARD_CONSTANTS.PINK_CARD_BG,
            }}
          >
            {/* Random Badge */}
            <div 
              className="absolute rounded-xl shadow-lg p-2 bg-gradient-to-r z-20"
              style={{
                ...badgePosition,
                width: FEATURE_CARD_CONSTANTS.DIMENSIONS.badge.width,
                height: FEATURE_CARD_CONSTANTS.DIMENSIONS.badge.height,
                background: `linear-gradient(to right, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.from}, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.to})`
              }}
            >
              <div className='flex text-white justify-start items-center gap-4'>
                {IconComponent ? (
                  <IconComponent className='w-6 h-6' />
                ) : (
                  <img src={FEATURE_CARD_CONSTANTS.DEFAULT_ICON} alt="default icon" className='w-6 h-6' />
                )}
                <p>{appName}</p>
              </div>
            </div>
            
            {/* Phone Image */}
            <img 
              src={phoneImage} 
              alt={title} 
              className='w-full h-full object-contain drop-shadow-lg relative z-10' 
            />
          </div>
        </div>
      </motion.div>

      {/* Right Section - Text Content */}
      <motion.div 
        className='flex items-start justify-start gap-3 w-1/2'
        variants={textVariants}
      >
        {/* Icon & Line */}
        <div className='flex flex-col items-center gap-3'>
          {/* Circle Icon */}
          <div 
            className="rounded-full shadow-3xl flex items-center justify-center"
            style={{
              width: FEATURE_CARD_CONSTANTS.DIMENSIONS.icon,
              height: FEATURE_CARD_CONSTANTS.DIMENSIONS.icon,
              background: `linear-gradient(to right, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.from}, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.to})`
            }}
          >
            {IconComponent ? (
              <IconComponent className='w-8 h-8 text-white' />
            ) : (
              <img src={FEATURE_CARD_CONSTANTS.DEFAULT_ICON} alt="default icon" className='w-8 h-8' />
            )}
          </div>
          
          {/* Vertical Line */}
          <svg 
            width="3" 
            height="179" 
            style={{
              background: `linear-gradient(to bottom, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.from}, ${FEATURE_CARD_CONSTANTS.GRADIENT_COLORS.to})`
            }}
          >
            <line x1="1" y1="0" x2="1" y2="168" strokeWidth="2" />
          </svg>
        </div>
        
        {/* Text Content */}
        <div className='flex flex-col gap-4 max-w-2xl'>
          {/* Title - Aligned with Circle Icon */}
          <h1 className='text-4xl font-bold' style={{ marginTop: '10px' }}>
            Fitur <span style={{ color: appNameColor }}>{appName}</span> {title}
          </h1>
          
          {/* Description */}
          <p className='text-gray-700 leading-relaxed'>
            {description}
          </p>
          
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FeatureCard;
