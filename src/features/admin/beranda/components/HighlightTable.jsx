import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import InputField from "../../../../components/common/InputField";
import { Icon } from "@iconify/react";
import ActionButton from "../../../../components/common/ActionButton";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";

export default function HighlightTable({ rows, updateRow,updateRowArray, deletePoint }) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

   const handleImageChange = (index, file) => {
    if (!file) return;
    const newRow = { ...rows[index], image: file };

    const reader = new FileReader();
    reader.onload = () => {
      newRow.preview = reader.result;
      updateRow(index, newRow);
    };
    reader.readAsDataURL(file);
  };

  const handleTextChange = (index, value) => {
    const newRows = { ...rows[index], text: value };
    updateRow(index, newRows);
  };

  const confirmDelete = () => {
    const row = rows[selectedIndex];

    if (row.id && deletePoint) {
      deletePoint(row.id); 
    }

    const newRows = [...rows];
    newRows[selectedIndex] = {
      ...newRows[selectedIndex],
      text: "",
      image: null,
      preview: null,
    };
    setSelectedIndex(null);
    setIsDeleteModalOpen(false);
    updateRowArray(newRows); 
  };

  const openDeleteModal = (index) => {
    setSelectedIndex(index);
    setIsDeleteModalOpen(true);
  };


  return (
    <>
      <div className="w-full overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full min-w-[700px] border-collapse">
          <colgroup>
            <col className="w-[20%]" />
            <col className="w-[60%]" />
            <col className="w-[20%]" />
          </colgroup>

          <thead>
            <tr className="bg-[#AA494E] text-white text-[13px] font-semibold inter">
              <th className="p-2 text-center ">Icon</th>
              <th className="p-2 text-left ">Keterangan</th>
              <th className="p-2 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-gray-200">
                <td className="py-5 px-3 text-center align-top ">
                  <div className="relative w-20 h-20 rounded-lg flex items-center justify-center bg-white cursor-pointer hover:bg-gray-100 mx-auto">
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none rounded-lg"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="calc(100% - 1px)"
                        height="calc(100% - 1px)"
                        rx="5"
                        ry="5"
                        fill="none"
                        stroke="rgba(139, 139, 139, 0.7)"
                        strokeWidth="1"
                        strokeDasharray="5 5"
                      />
                    </svg>

                    {row.image ? (
                      <>
                        <img
                          src={row.preview || row.image || "/images/photo.png"}
                          alt="icon"
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <button
                          onClick={() => openDeleteModal(index)} 
                          className="absolute -top-2 -right-2 bg-[#DE1B1B] text-white rounded-full p-1.5 z-10 transform transition-transform hover:scale-105"
                        >
                          <Icon
                            icon="streamline:delete-1-solid"
                            width="10"
                            height="10"
                          />
                        </button>
                      </>
                    ) : (
                      <label className="flex flex-col items-center text-[#8B8B8B] text-sm cursor-pointer z-10">
                        <span className="text-xl">
                          <img
                            src={row.preview || row.image || "/images/photo.png"}
                            alt="Tambah Gambar"
                            className="w-[50px] h-[50px] mb-1"
                          />
                        </span>
                        <span className="text-[7px] font-medium inter">
                          Tambah Gambar
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageChange(index, e.target.files[0])
                          }
                        />
                      </label>
                    )}
                  </div>
                </td>

                <td className="py-5 px-3 align-middle ">
                  <InputField
                    inputStyle="!mb-0"
                    name="judul_section"
                    placeholder="Masukkan keterangan"
                    value={row.text}
                    onChange={(e) => handleTextChange(index, e.target.value)}
                  />
                </td>

                <td className="py-5 px-3 text-center align-middle">
                  <ActionButton
                    onClick={() => openDeleteModal(index)} 
                    icon={Trash2}
                    color="#AA494E"
                    hoverBg="#FFF1F1"
                    size={17}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
