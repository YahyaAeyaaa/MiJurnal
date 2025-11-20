import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import InputField from "../../../components/common/InputField";
import Button from "../../../components/common/Button";
import TextareaField from "../../../components/common/TextareaField";
import { Toasts } from "../../../utils/Toast";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [captchaValue, setCaptchaValue] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!captchaValue) {
      Toasts("Silakan verifikasi CAPTCHA dulu.");
      return;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FBFBFB] border border-[#CFCFCF] rounded-xl shadow-sm p-10 min-h-[638px] flex flex-col justify-between"
    >
      <div>
        <h2 className="text-lg md:text-[25px] font-bold mb-1">Hubungi Kami</h2>
        <p className="text-sm md:text-[15px] text-[#1F1C14] mb-10">
          Silakan hubungi kami jika mengalami masalah teknis atau butuh informasi.
        </p>

        <InputField
          label="Nama Lengkap"
          name="name"
          placeholder="Masukkan nama lengkap Anda"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          placeholder="Masukkan email Anda"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <TextareaField
          name="message"
          label="Pesan Anda"
          value={formData.message}
          onChange={handleChange}
          placeholder="Masukkan pesan yang ingin Anda sampaikan"
          required
        />

        <div className="mt-4">
          <ReCAPTCHA
            sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
            onChange={(value) => setCaptchaValue(value)}
          />
        </div>
      </div>
      <div>
        <Button
          type="submit"
          fullWidth
          disabled={!captchaValue}
          className={`py-2.5 rounded-[10px] text-white font-bold transition ${
            captchaValue
              ? "bg-gradient-to-r from-primary-orange to-primary-red hover:opacity-90"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          Kirim Pesan
        </Button>
      </div>
    </form>
  );
}
