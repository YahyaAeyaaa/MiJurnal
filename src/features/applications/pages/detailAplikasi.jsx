import React from "react";
import { useParams } from "react-router-dom";
import ApplicationLayout from "../components/ApplicationLayout";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { useApplicationDetail } from "../hooks/useApplicationDetail";

const DetailAplikasi = () => {
  const { slug } = useParams();

  const { data: application, isLoading, error } = useApplicationDetail({
    slug,
  });

  if (isLoading) {
    return <LoadingSpinner text="Memuat detail aplikasi..." />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold mb-4">Gagal memuat aplikasi</h1>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold mb-4">Aplikasi tidak ditemukan</h1>
        <p className="text-gray-600">
          Pastikan URL yang Anda akses sudah benar atau pilih aplikasi dari
          halaman daftar aplikasi.
        </p>
      </div>
    );
  }

  const heroData = {
    title: application.name,
    description: application.description,
    primaryButtonText: application.button_text || "Selengkapnya",
    primaryButtonColor: application.text_color || "#E45E14",
    showGooglePlayButton: true,
    imageSrc: application.image,
    imageAlt: application.name,
    reverse: true,
  };

  const featuresData =
    application.features?.map((feature) => ({
      // Heading card: "Fitur {lead_in_text} {feature.name}"
      title: feature.name,
      description: feature.description || application.description,
      appName: application.lead_in_text || application.name,
      appNameColor: application.text_color || "#CA2323",
      backgroundColor: feature.color_gradient_start || "#FF6B6B",
      phoneImage:
        feature.feature_image || "/images/phone/iPhone15Pro.svg",
      circleIcon: null,
      circleIconText: null,
      buttonText: application.button_text || "Selengkapnya",
      buttonColor: application.text_color || "#E45E14",
      linkRoute: application.button_link || "#",
    })) || [];

  return (
    <ApplicationLayout heroData={heroData} featuresData={featuresData} />
  );
};

export default DetailAplikasi;
