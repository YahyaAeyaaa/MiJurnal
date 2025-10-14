import { useState } from "react"
import InputField from "../../../components/common/InputField";
import Button from "../../../components/common/Button";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className="bg-[#FBFBFB] border border-[#CFCFCF] rounded-xl shadow-sm p-10 min-h-[638px] flex flex-col justify-between">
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

        <InputField
          label="No. Telp"
          type="text"
          name="phone"
          placeholder="Masukkan no. telp Anda"
          value={formData.phone}
          onChange={handleChange}
        />

        <div className="mb-4">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-[#1F1C14] mb-1"
          >
            Pesan Anda
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Masukkan pesan yang ingin Anda sampaikan"
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-[10px] border border-[#CFCFCF] px-3 py-2 text-sm placeholder:text-[#1F1C14]/80 placeholder:font-light focus:outline-none focus:ring-2 focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange"
          />
        </div>
      </div>
      <div>
        <Button
          type="submit"
          fullWidth
          className="py-2.5 rounded-[10px] bg-gradient-to-r from-primary-orange to-primary-red text-white font-bold hover:opacity-90 transition"
        >
          Kirim Pesan
        </Button>
      </div>
    </form>
  );
}
