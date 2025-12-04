import React, { useState } from "react";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import InputField from "../../../../../components/common/InputField";
import ActionButtons from "../../../tentang/components/ActionButtons";
import { CARD_STYLES } from "../../../tentang/constants/tentangConstants";
import { useNavigate } from "react-router-dom";

const UbahPassword = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState({});
  const [show, setShow] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleShow = (key) => {
    setShow((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col">
      <BreadCrumbs />

        <div
            className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-8 mt-6"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <InputField
                label="Masukkan Password Lama"
                type={show.old ? "text" : "password"}
                name="old_password"
                placeholder="Ketikkan password lama anda"
                value={formData.old_password}
                onChange={handleChange}
                required
                error={errors.old_password}
                rightIcon={
                <button
                    type="button"
                    onClick={() => toggleShow("old")}
                    className="text-gray-500"
                >
                    {show.old ? "🙈" : "👁️"}
                </button>
                }
            />

            <InputField
                label="Konfirmasi Password"
                type={show.confirm ? "text" : "password"}
                name="confirm_password"
                placeholder="Masukkan ulang password baru anda"
                value={formData.confirm_password}
                onChange={handleChange}
                required
                error={errors.confirm_password}
                rightIcon={
                <button
                    type="button"
                    onClick={() => toggleShow("confirm")}
                    className="text-gray-500"
                >
                    {show.confirm ? "🙈" : "👁️"}
                </button>
                }
            />
            
            <InputField
                label="Masukkan Password Baru"
                type={show.new ? "text" : "password"}
                name="new_password"
                placeholder="Ketikkan password baru anda"
                value={formData.new_password}
                onChange={handleChange}
                required
                error={errors.new_password}
                rightIcon={
                    <button
                    type="button"
                    onClick={() => toggleShow("new")}
                    className="text-gray-500"
                    >
                    {show.new ? "🙈" : "👁️"}
                    </button>
                }
            />
            </div>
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

export default UbahPassword;
