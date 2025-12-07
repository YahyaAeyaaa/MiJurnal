import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import classListData from "../data/class.json"
import Button from "../../../../components/common/Button";
import { Icon } from "@iconify/react";
import StudentTable from "../components/StudentTable";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
const TaskDetail = () => {
  const { classId, taskId } = useParams();
  const navigate = useNavigate();

  const kelas = classListData.find(
    (item) => item.id.toString() === classId
  );

  if (!kelas) {
    return (
      <div className="p-6">
        <p className="text-center text-gray-500">Kelas tidak ditemukan.</p>
      </div>
    );
  }

  const task = kelas.tugas.find(
    (t) => t.id.toString() === taskId
  );

  if (!task) {
    return (
      <div className="p-6">
        <p className="text-center text-gray-500">Tugas tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
        <BreadCrumbs 
          role="sekolah" 
          manual={[
          { label: `${kelas.title} (${kelas.teacher})` },
          { label: "Detail Tugas" }
        ]} />
        
      <div className="bg-white rounded-xl shadow-sm p-8 mt-6">
        <label className="block text-lg text-[#464646] font-semibold inter flex items-center gap-2">
          <Icon icon="mingcute:task-2-fill" width="20" className="text-primary-red" />
          <span>Detail Tugas</span>
        </label>
        
        <hr className="border-[#D9D9D9]/80 my-6" />

        <div className="grid grid-cols-1 md:grid-cols-3 inter gap-10">
          <div className="space-y-5 px-8 ">
            <div>
              <p className="text-sm font-medium text-[#686868]">Judul Tugas</p>
              <p className="text-base  text-black">
                {task.title}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#686868]">Tanggal Dibuat</p>
              <p className="text-base  text-black">
                {task.date}
              </p>
            </div>
          </div>

          <div className="col-span-2">
            <p className="text-sm font-medium text-[#686868]">Deskripsi Tugas</p>
            <p className="text-[19px] leading-relaxed text-[#464646]">
              {task.description}
            </p>
          </div>
        </div>
      </div>

      <StudentTable students={task.students} />

      <div className="flex justify-end mt-4">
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

export default TaskDetail;
