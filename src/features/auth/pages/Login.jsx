import { useState } from "react";
import InputField from "../../../components/common/InputField";
import { highlightMiJurnal } from "../../../utils/highlightMiJurnal";
import Button from "../../../components/common/Button";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState(false)
  const [remember, setRemember] = useState(false);

  return (
    <div className="relative md:h-screen bg-white px-6 md:px-12 py-10 flex flex-col items-center justify-center">
      <div className="absolute top-8 left-6 md:left-12">
        <img src="/images/logo.png" alt="Logo" className="w-[180px] h-full object-contain" />
      </div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="w-full md:w-1/2 max-w-2xl ">
          {error ? (
            <h2 className="text-[22px] md:text-[28px] font-semibold  leading-snug my-16 md:my-10 tracking-[0.1em]">
              <span className="text-primary-orange">Oops!</span> Terjadi{" "}
              <span className="text-primary-red">kesalahan</span> saat login.
            </h2>
          ) : (
            <h2 className="text-[22px] md:text-[28px] text-[#444B59] font-semibold my-16 md:my-10 leading-snug tracking-[0.1em]">
              {highlightMiJurnal("Mari mulai perjalanan produktif bersama MiJurnal")}
            </h2>
          )}

          <form action="">
            <InputField
              label="Email"
              type="email"
              name="email"
              placeholder="Masukkan email Anda"
              value={formData.email}
              onChange={handleChange}
              styleLabel='text-[16px] text-[#444B59] tracking-[0.1em]'
              styleInput='px-4 py-2'
              required
            />

            <InputField
              label="Password"
              type="password"
              name="password"
              placeholder="Masukkan password Anda"
              value={formData.password}
              onChange={handleChange}
              styleLabel='text-[16px] text-[#444B59] tracking-[0.1em]'
              styleInput='px-4 py-2'
              styleButton='top-3 right-4'
              required
            />

            <label className="flex items-center gap-2  cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="peer hidden"
              />
              <div className="w-5 h-5 rounded-full border-2 border-primary-orange flex items-center justify-center my-6">
                <div
                  className={`w-3 h-3 rounded-full bg-primary-orange transition-opacity ${
                    remember ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
              <span className="text-[#444B59] text-sm md:text-base tracking-[0.1em]">Ingat Saya</span>
            </label>

            <Button
              onClick={() => setError(!error)}
              fullWidth
              className=" md:text-base font-extrabold rounded-full bg-gradient-to-r from-primary-orange to-primary-red text-white hover:opacity-90 transition tracking-[0.1em]"
            >
              LOGIN
            </Button>
          </form>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/images/bro.png"
            alt="Login illustration"
            className="max-w-xl w-[400px] h-auto"
          />
        </div>
      </div>
    </div>
  );
}
