import React from 'react'
import HeroSection from './HeroSection'
import FeatureCard from './FeatureCard'
import TestimonialSection from '../../home/sections/TestimonialSection'
import FAQSection from '../../home/sections/FAQSection'

const ApplicationLayout = ({ 
  heroData, 
  featuresData 
}) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection {...heroData} />
      
      {/* Features Section */}
      <div id="features-section" className="mt-8 sm:mt-16 md:mt-30">
        {featuresData.map((feature, index) => (
          <FeatureCard
            key={index}
            {...feature}
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      {/* Testimonial Section */}
      <TestimonialSection />

      {/* FAQ Section */}
      <FAQSection />
    </div>
  )
}

export default ApplicationLayout
