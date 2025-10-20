import { useState } from "react";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import InputField from "../../../../components/common/InputField";
import ApplicationTable from "../components/ApplicationTable";
import Button from "../../../../components/common/Button";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../utils/Toast";
import ChooseAppModal from "../components/ChooseAppModal";
import EditAppModal from "../components/EditAppModal";
import ColorPicker from "../../../../components/common/ColorPicker";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";
import data from "../data/appsData.json"

const AppsSectionPage = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [color, setColor] = useState("");
  const [formData, setFormData] = useState({ teks_pengantar: "" });
  const [apps, setApps] = useState(data.apps);
  const appOptions = data.appOptions;

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedToDelete, setSelectedToDelete] = useState(null);

  const handleDelete = (item) => {
    setSelectedToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setApps((prev) => prev.filter((app) => app.name !== selectedToDelete.name));
    setIsDeleteModalOpen(false);
    setSelectedToDelete(null);
  };

  const handleAddApp = () => {
    if (apps.length >= 3) {
      Toasts("warning", 3000, "Maksimal Aplikasi tercapai!", "Kamu hanya bisa menambahkan 3 Aplikasi.");
      return;
    }
    setIsModalOpen(true);
  };

  const handleConfirmAdd = (selected) => {
    setIsModalOpen(false);
    const chosen = appOptions.find((opt) => opt.value === selected);
    if (chosen) {
      setApps((prev) => [
        ...prev,
        { name: chosen.label, description: "Deskripsi default.", image: "/img/default.png" },
      ]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = (item) => {
    setSelectedApp(item);
    setIsEditModalOpen(true);
  };

  const handleConfirmEdit = (selectedValue) => {
    const chosen = appOptions.find((opt) => opt.value === selectedValue);
    if (chosen) {
      setApps((prev) =>
        prev.map((app) =>
          app.name === selectedApp.name
            ? { ...app, name: chosen.label }
            : app
        )
      );
    }
    setIsEditModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "Apps Section" }]} />

      <FormSectionWrapper
        title="Lead-in Text Apps Section"
        description="Lead-in text / Teks pengantar akan tampil sebagai judul utama untuk bagian testimoni"
      >
        <InputField
          label="Masukkan Teks Pengantar"
          name="teks_pengantar"
          placeholder="Masukkan teks pengantar"
          value={formData.teks_pengantar}
          onChange={handleChange}
          required
        />
      </FormSectionWrapper>

      <FormSectionWrapper
        title="List Aplikasi"
        description="Kustomisasi aplikasi-aplikasi apa saja yang ingin Anda tampilkan di halaman terdepan landing page (<span class='text-red-500'>maksimal 3 aplikasi</span>)"
        showButton
        onButtonClick={handleAddApp}
        buttonText="Pilih Aplikasi"
      >
        <ApplicationTable data={apps} onEdit={handleEdit} onDelete={handleDelete} />
      </FormSectionWrapper>

      <FormSectionWrapper
        title="Pengaturan Warna Tombol Aksi"
        description="Atur warna tombol aksi pada deskripsi setiap aplikasi"
      >
         <ColorPicker color={color} setColor={setColor} label='Input Warna Teks' required name='color' />
         <p className="inter text-[10px] text-[#8B8B8B]/50 mt-1">Warna akan tampil pada teks aplikasi</p>
      </FormSectionWrapper>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
        <p className="text-[13px] font-medium inter text-[#8B8B8B] text-left">
          Aplikasi yang Ditambahkan: {apps.length} / 3 Slide
        </p>
        <div className="flex gap-3 self-end sm:self-auto">
          <Button onClick={() => navigate(-1)} className="text-[13px] font-bold bg-[#8B8B8B] rounded-lg hover:bg-gray-500 text-white">
            Kembali
          </Button>
          <Button className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white">Simpan</Button>
        </div>
      </div>

      <ChooseAppModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAdd}
        options={appOptions}
      />

      <EditAppModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onConfirm={handleConfirmEdit}
        defaultValue={
          appOptions.find(
            (opt) => opt.label === selectedApp?.name
          )?.value || ""
        }
        options={appOptions}
      />
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default AppsSectionPage;
