import { Icon } from "@iconify/react";
import userList from "../data/userList"; // sesuaikan path

export default function ExportButtons() {

  // Export CSV
  const exportCSV = () => {
    const headers = ["ID", "Nama", "Tanggal", "Role", "Status"];
    const rows = userList.map(u => [u.id, u.nama, u.tanggal, u.role, u.status]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "user_list.csv";
    link.click();
  };

  // Export Excel sederhana
  const exportExcel = () => {
    let excelContent = `<table><tr><th>ID</th><th>Nama</th><th>Tanggal</th><th>Role</th><th>Status</th></tr>`;
    userList.forEach(u => {
      excelContent += `<tr><td>${u.id}</td><td>${u.nama}</td><td>${u.tanggal}</td><td>${u.role}</td><td>${u.status}</td></tr>`;
    });
    excelContent += `</table>`;
    const blob = new Blob([excelContent], { type: "application/vnd.ms-excel" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "user_list.xls";
    link.click();
  };

  // Export PDF sederhana
  const exportPDF = () => {
    let pdfContent = "User List\n\n";
    userList.forEach(u => {
      pdfContent += `${u.id} | ${u.nama} | ${u.tanggal} | ${u.role} | ${u.status}\n`;
    });
    const blob = new Blob([pdfContent], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "user_list.pdf";
    link.click();
  };

  return (
    <div className="flex items-center gap-3 bg-[#F2F2F7] border border-[#D9D9D9] rounded-2xl p-2 shadow-sm">

      <button
        className="w-5 h-5 flex items-center justify-center text-[#818181] hover:bg-gray-200 rounded-md transition"
        onClick={() => alert("Upload dummy")}
      >
        <Icon icon="material-symbols:upload-rounded" width="22" />
      </button>

      <button
        className="flex items-center justify-center text-white rounded-md transition"
        onClick={exportExcel}
      >
        <Icon icon="icon-park-solid:file-excel" width="22" color="#1D9375" />
      </button>

      <button
        className="w-5 h-5 flex items-center justify-center text-white rounded-md transition"
        onClick={exportCSV}
      >
        <Icon icon="teenyicons:csv-solid" width="20" color="#1F51D2" />
      </button>

      <button
        className="w-5 h-5 flex items-center justify-center text-white rounded-md transition"
        onClick={exportPDF}
      >
        <Icon icon="teenyicons:pdf-solid" width="20" color="#D21F28"/>
      </button>

    </div>
  );
}