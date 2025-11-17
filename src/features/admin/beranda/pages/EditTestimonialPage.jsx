import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import { IoMdStar } from "react-icons/io";
import InputField from "../../../../components/common/InputField";
import FileInput from "../../../../components/common/FileInput";
import Button from "../../../../components/common/Button";
import dummyTestimonials from "../data/testimonialData.json"
import TextareaField from "../../../../components/common/TextareaField";

const EditTestimonialPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [formData, setFormData] = useState({
    user_name: "",
    review: "",
    app_name: "",
    gambar_profile: null,
  });

  useEffect(() => {
    const found = dummyTestimonials.find(
      (item) => item.id === parseInt(id)
    );
    if (found) {
      setFormData({
        user_name: found.name,
        review: found.review,
        app_name: found.app,
        gambar_profile: found.image,
      });
      setRating(found.rating);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs
        manual={[
          { label: "Testimonial Section", path: "/admin/beranda/testimonial-section" },
          { label: "Edit Testimonial" },
        ]}
      />

      <form>
        <div className="bg-white p-7.5 rounded-[10px]">
            <FileInput
                label="Gambar Profile"
                name="gambar_profile"
                required
                accept="image/*"
                value={formData.gambar_profile} 
                onChange={handleChange}
            />

            <InputField
                label="Nama User"
                name="user_name"
                placeholder="Masukkan nama Anda"
                value={formData.user_name}
                onChange={handleChange}
                required
            />

            <TextareaField
                label="Alasan Pengguna"
                name="review"
                placeholder="Ceritakan alasan Anda"
                value={formData.review}
                onChange={handleChange}
                required
            />

            <InputField
                label="Nama Aplikasi"
                name="app_name"
                placeholder="Masukkan nama aplikasi"
                value={formData.app_name}
                onChange={handleChange}
                required
            />

            <div className="flex flex-col items-start gap-2">
                <label className="inter font-regular text-[13px] text-black">
                Rating Pengguna<span className="text-primary-orange">*</span>
                </label>

                <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                    <IoMdStar
                    key={star}
                    size={30}
                    onClick={() => setRating(star)}
                    className={`cursor-pointer transition-colors ${
                        star <= rating ? "text-[#FFAD33]" : "text-[#D2D2D2]"
                    }`}
                    />
                ))}
                </div>

                <p className="text-[10px] text-[#8B8B8B50] inter">
                Pilih rating yang sesuai dengan tingkat kepuasan pengguna.
                </p>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
            <div className="flex gap-3 self-end sm:self-auto">
                <Button
                type="button"
                onClick={() => navigate(-1)}
                className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
                >
                    Kembali
                </Button>
                <Button
                type="submit"
                className="bg-primary-orange text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
                >
                    Simpan
                </Button>
            </div>
        </div>
      </form>
    </div>
  );
};

export default EditTestimonialPage;
