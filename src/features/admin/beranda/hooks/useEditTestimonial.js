import { useState, useEffect } from "react";
import useTestimonialSection from "../controller/useTestimonialSection";

export default function useEditTestimonial(id, navigate) {
  const { getTestimonialById, updateTestimonial, loading } = useTestimonialSection();
  const [formData, setFormData] = useState({
    user_name: "",
    review: "",
    app_name: "",
    gambar_profile: null,
  });
  const [rating, setRating] = useState(0);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const data = await getTestimonialById(id);

        setFormData({
          user_name: data?.name || "",
          review: data?.comment || "",
          app_name: data?.application || "",
          gambar_profile: null,
        });

        setRating(data?.rating || 0);
        setPreview(data?.photo || null); 
      } catch (err) {
        console.error("Gagal fetch testimonial:", err);
      }
    };

    fetchDetail();
  }, [id]);


  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setPreview(URL.createObjectURL(files[0])); 
    }

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", formData.user_name);
    payload.append("comment", formData.review);
    payload.append("application", formData.app_name);
    payload.append("rating", rating);

    if (formData.gambar_profile instanceof File) {
      payload.append("photo", formData.gambar_profile);
    }

    try {
      await updateTestimonial(id, payload, true);
      navigate("/admin/beranda/testimonial-section");
    } catch (err) {
      console.error("Gagal update testimonial:", err);
    }
  };

  return {
    formData,
    setFormData,
    rating,
    setRating,
    preview,
    setPreview,
    loading,
    handleChange,
    handleSubmit,
  };
}
