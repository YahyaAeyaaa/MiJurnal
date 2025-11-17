import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import InputField from "../../../../components/common/InputField";
import TextareaField from "../../../../components/common/TextareaField";
import Button from "../../../../components/common/Button";

const FooterSectionPage = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    web_description: "",
    address: "",
    email: "",
    phone_number: "",
    youtube_link: "",
    facebook_link: "",
    x_link: "",
    instagram_link: "",
    linkedin_link: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImage(imageURL);
    }
  };

  const handleClear = () => {
    setImage(null);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "Footer Section" }]} />

      <FormSectionWrapper
        title="Footer"
        description="Kustomisasi footer Anda dengan mengisi form di bawah ini."
      >
        <div className="w-full">
          <label className="block text-sm font-semibold inter text-[#000405] mb-4 flex items-center gap-2">
            <Icon
              icon="material-symbols:image"
              width="20"
              height="20"
              className="text-primary-red"
            />
            <span>Logo</span>
          </label>

          <div className="relative w-[160px] h-[80px] rounded-lg flex items-center justify-center bg-[#F9FAFB] cursor-pointer hover:bg-gray-100 transition">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none rounded-lg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="8"
                ry="8"
                fill="none"
                stroke="rgba(160, 160, 160, 0.7)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            </svg>

            {image ? (
              <>
                <img
                  src={image}
                  alt="preview"
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  onClick={handleClear}
                  className="absolute -top-2 -right-2 bg-[#DE1B1B] text-white rounded-full p-1.5 z-10 transform transition-transform hover:scale-110"
                >
                  <Icon
                    icon="streamline:delete-1-solid"
                    width="10"
                    height="10"
                  />
                </button>
              </>
            ) : (
              <label className="flex flex-col items-center justify-center text-[#8B8B8B] text-sm cursor-pointer z-10">
                <span className="text-xl"><img
                            src="/images/photo.png"
                            alt="Tambah Gambar"
                            className="w-[45px] h-[45px]"
                        /> </span>
                <span className="text-[11px] font-medium inter">
                  Unggah Gambar
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            )}
          </div>
        </div>

        <hr className="border-[#D9D9D9]/80 my-6" />

        <label className="block text-sm font-semibold inter text-[#000405] mb-4 flex items-center gap-2">
          <Icon
            icon="material-symbols:description"
            width="20"
            height="20"
            className="text-primary-red"
          />
          <span>Tentang Website</span>
        </label>

        <TextareaField
          name="web_description"
          placeholder="Masukkan deskripsi tentang website Anda"
          value={formData.web_description}
          onChange={handleChange}
          required
          inputStyle="!mb-0"
        />

        <hr className="border-[#D9D9D9]/80 my-6" />

        <label className="block text-sm font-semibold inter text-[#000405] mb-6 flex items-center gap-2">
          <Icon
            icon="flowbite:address-book-solid"
            width="20"
            height="20"
            className="text-primary-red"
          />
          <span>Alamat Kami</span>
        </label>

        <TextareaField
          label="Alamat"
          name="address"
          placeholder="Masukkan alamat kantor Anda"
          value={formData.address}
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="Masukkan email"
            value={formData.email}
            onChange={handleChange}
          />

          <InputField
            label="No Telp."
            name="phone_number"
            type="text"
            placeholder="Masukkan nomor telepon"
            value={formData.phone_number}
            onChange={handleChange}
          />
        </div>

        <hr className="border-[#D9D9D9]/80 my-6" />

        <label className="block text-sm font-semibold inter text-[#000405] mb-6 flex items-center gap-2">
          <Icon
            icon="material-symbols-light:media-link"
            width="20"
            height="20"
            className="text-primary-red"
          />
          <span>Platform Media</span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Youtube"
            name="youtube_link"
            type="text"
            placeholder="Masukkan link YouTube Anda"
            value={formData.youtube_link}
            onChange={handleChange}
          />

          <InputField
            label="Facebook"
            name="facebook_link"
            type="text"
            placeholder="Masukkan link Facebook Anda"
            value={formData.facebook_link}
            onChange={handleChange}
          />

          <InputField
            label="X"
            name="x_link"
            type="text"
            placeholder="Masukkan link X Anda"
            value={formData.x_link}
            onChange={handleChange}
          />

          <InputField
            label="Instagram"
            name="instagram_link"
            type="text"
            placeholder="Masukkan Instagram Anda"
            value={formData.instagram_link}
            onChange={handleChange}
          />
          <InputField
            label="LinkedIn"
            name="linkedin_link"
            type="text"
            placeholder="Masukkan link LinkedIn Anda"
            value={formData.linkedin_link}
            onChange={handleChange}
            inputStyle="!mb-0"
          />
        </div>
      </FormSectionWrapper>

      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
        <div className="flex gap-3 self-end sm:self-auto">
          <Button
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>
          <Button className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white">
            Simpan
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FooterSectionPage;
