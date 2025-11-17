import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import InputField from "../../../../components/common/InputField";
import TextareaField from "../../../../components/common/TextareaField";
import Button from "../../../../components/common/Button";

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

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs />

      <form>
        <FormSectionWrapper
          title="Setting Kontak"
          description="Akan tampil pada bagian kontak, membantu pengunjung mengetahui cara menghubungi kami dengan mudah dan cepat."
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
            label="No. Telp"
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
          />
        </FormSectionWrapper>

        <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
          <div className="flex gap-3 justify-end self-end sm:self-auto">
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
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
