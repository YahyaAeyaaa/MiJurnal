export default function FormSectionWrapper({ title, description, children }) {
  return (
    <div className="bg-white p-7.5 rounded-[10px]">
      <h2 className="inter text-[15px] font-semibold text-[#000405] mb-1">
        {title}
      </h2>
      {description && (
        <p className="inter text-xs text-[#000405]/60 mb-4">{description}</p>
      )}

      <hr className="border-[#D9D9D9]/80 mb-6" />

      <div className="flex flex-col">
        {children}
      </div>
    </div>
  );
}
