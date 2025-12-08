import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import classListData from "../data/class.json";
import Button from "../../../../components/common/Button";
import { Icon } from "@iconify/react";
import AbsenceTable from "../components/AbsenceTable";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";

const JournalDetail = () => {
  const { classId, journalId } = useParams();
  const navigate = useNavigate();

  const kelas = classListData.find(
    (item) => item.id.toString() === classId
  );

  if (!kelas) {
    return <p className="text-center p-6 text-gray-500">Kelas tidak ditemukan.</p>;
  }

  const task = kelas.jurnal.find(
    (t) => t.id.toString() === journalId
  );

  if (!task) {
    return <p className="text-center p-6 text-gray-500">Jurnal tidak ditemukan.</p>;
  }

  return (
    <div className="p-6">

      <BreadCrumbs 
        role="sekolah" 
        manual={[
        { label: `${kelas.title} (${kelas.teacher})` },
        { label: "Detail Jurnal" }
      ]} />

      <div className="bg-white p-8 rounded-xl shadow-sm mt-6">
        <div className="flex items-center gap-3">
          <Icon icon="mingcute:task-2-fill" className="text-primary-red" width={22} />
          <h2 className="text-lg font-semibold text-[#464646]">Detail Jurnal</h2>
        </div>

        <hr className="border-[#D9D9D9]/80 my-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 px-8 inter gap-10">

          <div>
            <p className="text-sm text-[#686868]">Judul Jurnal</p>
            <p className="text-base text-black">{task.title}</p>
          </div>

          <div>
            <p className="text-sm text-[#686868]">Tanggal</p>
            <p className="text-base text-black">{task.date}</p>
          </div>

        </div>
        <div className="mt-4 px-8">
            <p className="text-sm text-[#686868]">Deskripsi</p>
            <p className="text-[19px] text-black">{task.description}</p>
          </div>
      </div>

      <AbsenceTable students={task.students} />

      <div className="flex bg-white p-4 rounded-[10px] justify-end mt-4">
        <Button
          onClick={() => navigate(-1)}
          className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
        >
          Kembali
        </Button>
      </div>
    </div>
  );
};

export default JournalDetail;
