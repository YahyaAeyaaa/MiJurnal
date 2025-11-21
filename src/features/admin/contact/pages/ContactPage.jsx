import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import InputField from "../../../../components/common/InputField";
import Button from "../../../../components/common/Button";
import TextareaField from "../../../../components/common/TextareaField";

const ContactPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    telephone: "",
    address: "",
    office_maps: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form data:", formData);
  };

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs manual={[{ label: "Pengaturan Halaman Kontak" }]} />

      <form onSubmit={handleSubmit}>
        <FormSectionWrapper
          title="Setting Kontak"
          description="Menampilkan informasi agar pengunjung dapat menghubungi kami dengan mudah dan cepat."
        >
          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="Masukkan alamat email Anda"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <InputField
            label="No.Telp"
            name="telephone"
            type="tel"
            placeholder="Masukkan nomor telepon Anda"
            value={formData.telephone}
            onChange={handleChange}
            required
          />

          <TextareaField
            label="Alamat Kantor"
            name="address"
            placeholder="Masukkan alamat kantor Anda"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <TextareaField
            label="Maps Kantor"
            name="office_maps"
            placeholder="Masukkan link embed dari Google Maps"
            value={formData.office_maps}
            onChange={handleChange}
            required
            inputStyle="!mb-0"
          />
        </FormSectionWrapper>

        <div className="flex justify-end gap-3 bg-white p-5 rounded-[10px] mt-6">
          <Button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>

          <Button
            type="submit"
            className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
          >
            Simpan
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
