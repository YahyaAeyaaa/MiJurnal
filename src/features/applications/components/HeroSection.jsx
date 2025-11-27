import React from "react";
import Button from "../../../components/common/Button";
import BannerLanding from "../../../components/BannerLanding";

const HeroSection = ({
  title,
  description,
  primaryButtonText = "Jelajahi Aplikasi",
  primaryButtonColor = "#E45E14",
  showGooglePlayButton = true,
  imageSrc = "/svg/teach.svg",
  imageAlt = "Hero Illustration",
  onPrimaryButtonClick,
  reverse = false,
}) => {
  const googlePlayButton = showGooglePlayButton ? (
    <Button className="bg-white border-2 border-orange-500 rounded-xl px-3 sm:px-4 md:px-6 font-semibold hover:bg-orange-50 transition-colors flex items-center gap-2 justify-center text-sm sm:text-base">
      <img
        src="/images/backgrounds/google-play.png"
        alt="Google Play"
        className="w-5 h-5 sm:w-6 sm:h-6"
      />
      <div>
        <p className="text-xs">DAPATKAN DI</p>
        <p className="font-extrabold text-xs sm:text-sm md:text-md">
          Google Play
        </p>
      </div>
    </Button>
  ) : null;

  return (
    <BannerLanding
      title={title}
      description={description}
      buttonText={primaryButtonText}
      onButtonClick={onPrimaryButtonClick}
      imageSrc={imageSrc}
      imageAlt={imageAlt}
      reverse={reverse}
      extraActions={googlePlayButton}
      buttonClassName="px-5 sm:px-6 md:px-8 rounded-xl font-semibold text-white border-0"
      buttonStyle={{ backgroundColor: primaryButtonColor }}
    />
  );
};

export default HeroSection;