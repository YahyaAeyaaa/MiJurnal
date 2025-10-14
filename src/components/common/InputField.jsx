import { useState } from "react";
import { IoEyeOff, IoEye, IoAlertCircleOutline } from "react-icons/io5";

const InputField = ({
  label,
  required = false,
  type = "text",
  value,
  onChange,
  name,
  placeholder,
  error,
  styleInput,
  styleLabel,
  styleButton,
  readonly = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={name}
          className={`block text-sm font-semibold text-[#1F1C14] mb-1 ${styleLabel}`}
        >
          {label} {required && <span className="text-primary-orange">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          type={inputType}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          readOnly={readonly}
          className={`w-full rounded-[10px] border border-[#CFCFCF] px-3 py-2 text-sm placeholder:text-[#1F1C14]/80 placeholder:font-light focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange  ${styleInput} ${
            error ? "border-red-500" : ""
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            className={`absolute right-3 top-2.5 text-gray-500 ${styleButton}`}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <IoEye /> : <IoEyeOff />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
          <IoAlertCircleOutline /> {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
