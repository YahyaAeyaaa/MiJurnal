import React, { useState } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "../../../../components/PageHeader";
import classListData from "../data/class.json";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import clsx from "clsx";
import TasksTab from "./tabs/TaskTab";
import JournalTab from "./tabs/JournalTab";
import StudentTab from "./tabs/StudentTab";

export default function ClassDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("students");

  const data = classListData.find((c) => c.id.toString() === id);

  if (!data) {
    return <div className="p-6 text-red-600">Kelas tidak ditemukan.</div>;
  }

  console.log("DATA JURNAL", data.jurnal);

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs 
          role="sekolah" 
          manual={[
          { label: `${data.title} (${data.teacher})` }
        ]}
      />

      <PageHeader
        title={data.title}
        subtitle={`Oleh: ${data.teacher}`}
        stats={[
          `${data.siswa} Siswa`,
          `${data.tugas.length} Tugas`,
          `${data.jurnal.length} Jurnal`
        ]}
        code={data.kodeKelas}
        backgroundImage={data.image}
      />

      <div className="flex flex-col">
        <div className="flex flex-wrap justify-start gap-6 text-sm md:text-base">
          {[
            { key: "students", label: "Daftar Siswa" },
            { key: "tasks", label: "Daftar Tugas" },
            { key: "journals", label: "Daftar Jurnal" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={clsx(
                "pb-2 transition-colors inter text-xs duration-200 relative whitespace-nowrap",
                activeTab === item.key
                  ? "text-[#464646] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-primary-red after:rounded-full"
                  : "text-[#464646] hover:text-[#000405] font-medium"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="h-[0.5px] bg-[#D9D9D9] w-full "></div>
      </div>


      <div className="">
        {activeTab === "tasks" && (
          <TasksTab classId={id} tugas={data.tugas} />
        )}

        {activeTab === "journals" && (
          <JournalTab classId={id} jurnal={data.jurnal} />
        )}

        {activeTab === "students" && (
          <StudentTab 
            classId={id} 
            students={data.students || []} 
          />
        )}
      </div>
    </div>
  );
}
