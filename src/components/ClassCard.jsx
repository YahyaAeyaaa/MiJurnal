import React from "react";

export default function ClassCard({
  image,
  kodeKelas,
  title,
  teacher,
  siswa,
  tugas,
  jurnal,
  onDetail,
}) {
  return (
    <div className="bg-white rounded-[15px] shadow-[0_4px_18px_rgba(0,0,0,0.08)] border border-gray-200 overflow-hidden max-w-md">

      <div className="relative p-4 ">
        <img
          src={image}
          alt={title}
          className="w-full h-44 object-cover rounded-[10px]"
        />

        <div className="absolute inset-0 m-4 rounded-[10px] bg-black/35 backdrop-blur-[1px]"></div>

        <div className="absolute bottom-7 right-7 z-10 text-white">
          <p className="text-[10px] inter font-bold opacity-80 mb-1 text-right">Kode Kelas</p>

          <div className="flex gap-1.5">
            {kodeKelas.split("").map((char, i) => (
              <div
                key={i}
                className="bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/70 rounded-md w-[25px] h-[25px] text-[15px] font-semibold tracking-wide shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
              >
                {char}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="border-t border-[#D9D9D9]"></div>
      </div>


      <div className="px-4 py-3 inter">
        <h2 className="text-xl font-semibold text-[#464646]">{title}</h2>
        <p className="text-xs text-[#46464670] mt-0.5">Oleh: {teacher}</p>
      </div>

      <div className="inter px-4 pb-4 flex justify-center gap-4 text-center mt-1">

        <div>
          <div className="relative rounded-[5px] bg-[#FFEAEB] py-2 w-[81px] h-[71px] overflow-hidden">
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2
              w-[59px] h-[59px] rounded-full bg-white/30
              [box-shadow:0_4px_10px_rgba(0,0,0,0.04),inset_0_4px_10px_rgba(0,0,0,0.04)]"
            />
            <p className="text-xl font-semibold text-primary-red relative z-10">{siswa}</p>
            <p className="text-sm text-primary-red font-medium relative z-10 mt-2">Siswa</p>
          </div>
        </div>

        <div>
          <div className="relative rounded-[5px] bg-orange-50 py-2 w-[81px] h-[71px] overflow-hidden">
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2
              w-[59px] h-[59px] rounded-full bg-white/30
              [box-shadow:0_4px_10px_rgba(0,0,0,0.04),inset_0_4px_10px_rgba(0,0,0,0.04)]"
            />
            <p className="text-xl font-semibold text-orange-500 relative z-10">{tugas}</p>
            <p className="text-sm text-orange-500 font-medium relative z-10 mt-2">Tugas</p>
          </div>
        </div>

        <div>
          <div className="relative rounded-[5px] bg-green-50 py-2 w-[81px] h-[71px] overflow-hidden">
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2
              w-[59px] h-[59px] rounded-full bg-white/30
              [box-shadow:0_4px_10px_rgba(0,0,0,0.04),inset_0_4px_10px_rgba(0,0,0,0.04)]"
            />
            <p className="text-xl font-semibold text-green-500 relative z-10">{jurnal}</p>
            <p className="text-sm text-green-500 font-medium relative z-10 mt-2">Jurnal</p>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <button
          onClick={onDetail}
          className="w-full py-3 bg-primary-red text-white font-medium text-[13px] inter hover:bg-red-700 transition rounded-[8px]"
        >
          Detail
        </button>
      </div>

    </div>
  );
}
