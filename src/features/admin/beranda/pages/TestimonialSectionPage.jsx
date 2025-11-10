import { useState } from "react";
import TestimonialTable from "../components/TestimonialTable";
import data from "../data/testimonialData.json";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InputField from "../../../../components/common/InputField";
import { IoAddCircleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import Button from "../../../../components/common/Button";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";

export default function TestimonialSectionPage() {
  const navigate = useNavigate();
  const [testimonialData, setTestimonialData] = useState(data);
  const [formData, setFormData] = useState({
    kata_pengantar: "",
  });

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddTestimonial = () => {
    navigate("/admin/beranda/testimonial-add");
  };

  const handleDeleteClick = (testimonial) => {
    setTestimonialToDelete(testimonial);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteTestimonial = () => {
    setTestimonialData((prev) => prev.filter((item) => item.id !== testimonialToDelete.id));
    setIsDeleteModalOpen(false);
    setTestimonialToDelete(null);
  };

  const handleView = (item) => {
    navigate(`/admin/beranda/testimonial-detail/${item.id}`); 
  };

  const handleEditTestimonial = (item) => {
    navigate(`/admin/beranda/testimonial-edit/${item.id}`);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
        <BreadCrumbs manual={[{ label: "Testimonial Section" }]} />

        <div className="bg-white p-7.5 rounded-[10px]">
            <InputField
            label="Masukkan Lead-in Text"
            name="kata_pengantar"
            placeholder="Masukkan teks pengantar"
            value={formData.kata_pengantar}
            onChange={handleChange}
            required
            note="Text akan tampil sebagai judul utama untuk bagian testimoni"
            />

            <div className="flex items-center justify-end mt-8 mb-4">
            <button
                onClick={handleAddTestimonial}
                type="button"
                className="flex items-center gap-1 inter text-xs md:text-[15px] font-medium group"
            >
                <IoAddCircleOutline className="h-3 w-3 md:w-5 md:h-5 text-primary-red" />
                <span className="relative bg-gradient-to-b from-primary-orange to-primary-red bg-clip-text text-transparent after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-[#E45E14] after:to-[#CA2323] group-hover:after:w-full after:transition-all after:duration-300">
                Tambah Testimoni Baru
                </span>
            </button>
            </div>

            <TestimonialTable
                data={testimonialData}
                onView={handleView}
                onEdit={handleEditTestimonial}
                onDelete={handleDeleteClick}
            />
        </div>

        <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
            <div className="flex gap-3 self-end sm:self-auto">
            <Button
                onClick={() => navigate(-1)}
                className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
            >
                Kembali
            </Button>
            <Button className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white">
                Simpan
            </Button>
            </div>
        </div>

        <DeleteConfirmModal
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onConfirm={confirmDeleteTestimonial}
        />
    </div>
  );
}
