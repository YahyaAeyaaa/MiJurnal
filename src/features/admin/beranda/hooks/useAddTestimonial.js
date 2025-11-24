import { useState } from "react";
import useTestimonialSection from "../controller/useTestimonialSection";

export default function useAddTestimonial() {
  const { createTestimonial, loading } = useTestimonialSection();
  const [rating, setRating] = useState(0);
  const [formData, setFormData] = useState({
    user_name: "",
    review: "",
    app_name: "",
    gambar_profile: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e, navigate) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", formData.user_name);
    payload.append("comment", formData.review);
    payload.append("application", formData.app_name);
    payload.append("rating", rating);

    if (formData.gambar_profile instanceof File) {
      payload.append("photo", formData.gambar_profile);
    } else {
      console.warn("File gambar_profile tidak valid atau belum diisi");
      return; 
    }

    try {
      await createTestimonial(payload, true);
      navigate("/admin/beranda/testimonial-section");
    } catch (err) {
      console.error("Gagal menambahkan testimonial:", err);
    }
  };

  return { formData, setFormData, rating, setRating, loading, handleChange, handleSubmit };
}
