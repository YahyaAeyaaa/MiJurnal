import { FaEye } from "react-icons/fa6";
import ReusableTable from "../../../../../components/common/ReusableTable";
import ActionButton from "../../../../../components/common/ActionButton";
import { CircleCheck, LoaderCircle, CircleX } from "lucide-react";

export default function TransaksiTable({ data, onView }) {
  const columns = [
    { title: "No", dataIndex: "no", center: true, width: "60px" },

    { title: "Nama Pengguna", dataIndex: "nama", width: "220px" },

    {
      title: "Tanggal",
      dataIndex: "tanggal",
      center: true,
      render: (row) => (
        <span>{new Date(row.tanggal).toLocaleDateString("id-ID")}</span>
      ),
    },

    { title: "Total", dataIndex: "total", center: true },

    {
      title: "Status",
      center: true,
      render: (row) => {
        const statusMap = {
          lunas: { icon: CircleCheck, color: "#21A366", text: "Lunas" },
          pending: { icon: LoaderCircle, color: "#EFB700", text: "Pending" },
          gagal: { icon: CircleX, color: "#D62828", text: "Gagal" },
        };

        const current = statusMap[row.status.toLowerCase()] || statusMap["pending"];

        return (
          <span
            className="flex items-center justify-center gap-1 text-[12px] font-medium px-2 py-1 rounded-full"
            style={{ color: current.color }}
          >
            <current.icon size={14} />
            {current.text}
          </span>
        );
      },
    },

    { title: "Jenis Paket", dataIndex: "paket", className: "whitespace-normal" },
    {
      title: "Aksi",
      center: true,
      render: (item) => (
        <ActionButton
          onClick={() => onView(item.id)}
          icon={FaEye}
          color="#007BFF"
          hoverBg="#E7F1FF"
          size={17}
        />
      ),
    },
  ];

  return <ReusableTable columns={columns} data={data} />;
}
