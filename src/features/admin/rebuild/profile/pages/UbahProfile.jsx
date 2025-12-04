import React, { useState } from "react";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import InputField from "../../../../../components/common/InputField";
import TextareaField from "../../../../../components/common/TextareaField";
import FileInput from "../../../../../components/common/FileInput";
import { CARD_STYLES } from "../../../tentang/constants/tentangConstants";
import ActionButtons from "../../../tentang/components/ActionButtons";
import { useNavigate } from "react-router-dom";

const UbahProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: null,
    email: "",
    phone_number: "",
    office_address: "",
    username: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setFormData((prev) => ({ ...prev, image: file }));
  };

  return (
    <div className="flex flex-col">
      <BreadCrumbs />

      <div
        className="bg-white p-6 mt-6 rounded-xl shadow-sm flex flex-col gap-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FileInput
            label="Masukkan Foto Profil"
            name="image"
            required
            accept="image/*"
            onChange={handleImageChange}
            error={errors.image}
          />

          <InputField
            label="Alamat Email"
            name="email"
            type="email"
            placeholder="Masukkan email anda"
            value={formData.email}
            onChange={handleChange}
            required
            error={errors.email}
          />

          <InputField
            label="Nama Pengguna"
            name="username"
            type="text"
            placeholder="Masukkan nama anda"
            value={formData.username}
            onChange={handleChange}
            required
            error={errors.username}
          />

          <InputField
            label="Nomor Telpon"
            name="phone_number"
            type="tel"
            placeholder="Masukkan nomor telpon anda"
            value={formData.phone_number}
            onChange={handleChange}
            required
            error={errors.phone_number}
          />
        </div>

        <TextareaField
          label="Alamat"
          name="office_address"
          placeholder="Masukkan alamat anda"
          value={formData.office_address}
          onChange={handleChange}
          required
          error={errors.office_address}
        />    
      </div>
      
      <div className={`${CARD_STYLES.ACTION}`}>
          <ActionButtons
            onCancel={() => navigate(-1)}
            cancelText="Batal"
            saveText="Ubah"
          />
        </div>
    </div>
  );
};

export default UbahProfile;
