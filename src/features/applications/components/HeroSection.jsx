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
  googlePlayLink,
}) => {
  const googlePlayButton = showGooglePlayButton ? (
    <a
      href={googlePlayLink}
      target="_blank"
      rel="noopener noreferrer"
    >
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
    </a>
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
      // Perbesar ukuran tombol utama (padding & font-size) tanpa mengubah text
      buttonClassName="px-8 sm:px-10 md:px-12 py-3 sm:py-3 md:py-3 rounded-xl font-semibold text-sm sm:text-base md:text-lg text-white border-0"
      buttonStyle={{ backgroundColor: primaryButtonColor }}
    />
  );
};

export default HeroSection;