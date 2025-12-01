import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../components/common/SearchInput";
import Pagination from "../../../../components/Pagination";
import { CirclePlus, Eye, PencilLine, Trash2 } from "lucide-react";
import Button from "../../../../components/common/Button";
import ActionButton from "../../../../components/common/ActionButton";
import AddAppModal from "../components/AddAppModal";
import EditAppModal from "../components/EditAppModal";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";
import { useApplications } from "../services/useApplications";
import { createApplication, getApplicationById, updateApplication, deleteApplication } from "../services/applicationService";
import { useState } from "react";
import { Toasts } from "../../../../utils/Toast";
import { useDeleteModal } from "../../../../store/useDeleteModal";

const AppsSectionPage = () => {
    const navigate = useNavigate();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedAppId, setSelectedAppId] = useState(null);
    const [selectedAppData, setSelectedAppData] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingAppData, setIsLoadingAppData] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const { apps, isLoading, error, pagination, refresh, setPage } = useApplications();
    const { openDeleteModal } = useDeleteModal();

    const handleAddApp = () => {
        setIsAddModalOpen(true);
    };

    const handleEdit = async (appId) => {
        setSelectedAppId(appId);
        setIsLoadingAppData(true);
        try {
            const result = await getApplicationById(appId);
            if (result.application) {
                setSelectedAppData(result.application);
                setIsEditModalOpen(true);
            } else {
                Toasts('error', 3000, 'Gagal', 'Tidak dapat memuat data aplikasi');
            }
        } catch (error) {
            console.error('Error fetching application:', error);
            Toasts('error', 3000, 'Gagal', error.message || 'Gagal memuat data aplikasi');
        } finally {
            setIsLoadingAppData(false);
        }
    };

    const handleView = (appId) => {
        console.log("View app with ID:", appId);
        navigate(`/admin/aplikasi/detail/${appId}`);
    };

    const handleDelete = (appId) => {
        setSelectedAppId(appId);
        openDeleteModal(appId, async () => {
            if (!appId) {
                Toasts('error', 3000, 'Gagal', 'ID aplikasi tidak valid');
                return false;
            }

            setIsDeleting(true);
            try {
                await deleteApplication(appId);
                Toasts('success', 3000, 'Berhasil', 'Aplikasi berhasil dihapus');
                await refresh();
                setSelectedAppId(null);
                return true;
            } catch (error) {
                console.error('Error deleting application:', error);
                const errorMessage = error.response?.data?.meta?.message || error.message || 'Gagal menghapus aplikasi';
                Toasts('error', 3000, 'Gagal', errorMessage);
                return false;
            } finally {
                setIsDeleting(false);
            }
        });
    };

    const handleBack = () => {
        navigate("/admin/aplikasi");
    };

    const handleSaveApp = async (appData) => {
        setIsSaving(true);
        try {
            // Prepare FormData untuk mengirim file
            const formData = new FormData();
            
            // Tambahkan image jika ada
            if (appData.image instanceof File) {
                formData.append('image', appData.image);
            } else {
                throw new Error('Gambar aplikasi harus diisi');
            }
            
            // Tambahkan data lainnya (sesuai format Postman)
            formData.append('name', appData.name.trim());
            formData.append('description', appData.description.trim());
            formData.append('lead_in_text', appData.name.trim()); // Default lead_in_text sama dengan name
            
            // Parse warna gradient (format: "color1 ~ color2")
            if (appData.color) {
                const colors = appData.color.split(' ~ ');
                if (colors.length === 2) {
                    formData.append('text_color', colors[0].trim()); // Menggunakan color1 sebagai text_color
                }
            } else if (appData.color1) {
                formData.append('text_color', appData.color1.trim());
            } else {
                throw new Error('Warna harus diisi');
            }
            
            // Set default values (sesuai format Postman)
            formData.append('button_text', 'Selengkapnya');
            formData.append('is_active', '1'); // "1" untuk true, "0" untuk false (sesuai Postman)
            
            // Debug: Log FormData yang akan dikirim
            console.log('FormData yang dikirim:');
            for (let pair of formData.entries()) {
                if (pair[1] instanceof File) {
                    console.log(pair[0] + ': [File] ' + pair[1].name);
                } else {
                    console.log(pair[0] + ': ' + pair[1]);
                }
            }
            
            // Panggil API untuk create aplikasi
            const result = await createApplication(formData);
            
            if (result.application) {
                Toasts('success', 3000, 'Berhasil', 'Aplikasi berhasil ditambahkan');
                setIsAddModalOpen(false);
                // Refresh data aplikasi
                await refresh();
            } else {
                throw new Error('Gagal membuat aplikasi');
            }
        } catch (error) {
            console.error('Error saving application:', error);
            Toasts('error', 3000, 'Gagal', error.message || 'Gagal menambahkan aplikasi. Silakan coba lagi.');
            // Jangan tutup modal jika error, biarkan user coba lagi
            throw error; // Re-throw agar AddAppModal tahu ada error
        } finally {
            setIsSaving(false);
        }
    };

    const handleUpdateApp = async (appData) => {
        if (!selectedAppId) return;
        
        setIsSaving(true);
        try {
            // Prepare FormData untuk mengirim file
            const formData = new FormData();
            
            // Backend menggunakan POST langsung untuk update (tanpa method spoofing)
            
            // Tambahkan image jika ada (bisa File baru atau tetap pakai yang lama)
            if (appData.image instanceof File) {
                formData.append('image', appData.image);
            }
            // Jika image adalah string (URL), tidak perlu append (akan tetap pakai yang lama)
            
            // Tambahkan data lainnya (sesuai format Postman)
            formData.append('name', appData.name.trim());
            formData.append('description', appData.description.trim());
            formData.append('lead_in_text', appData.name.trim()); // Default lead_in_text sama dengan name
            
            // Parse warna gradient (format: "color1 ~ color2")
            if (appData.color) {
                const colors = appData.color.split(' ~ ');
                if (colors.length === 2) {
                    formData.append('text_color', colors[0].trim()); // Menggunakan color1 sebagai text_color
                }
            } else if (appData.color1) {
                formData.append('text_color', appData.color1.trim());
            } else {
                throw new Error('Warna harus diisi');
            }
            
            // Set default values (sesuai format Postman)
            formData.append('button_text', 'Selengkapnya');
            formData.append('is_active', appData.isActive ? '1' : '0'); // "1" untuk true, "0" untuk false
            
            // Debug: Log FormData yang akan dikirim
            console.log('FormData yang dikirim (Update):');
            for (let pair of formData.entries()) {
                if (pair[1] instanceof File) {
                    console.log(pair[0] + ': [File] ' + pair[1].name);
                } else {
                    console.log(pair[0] + ': ' + pair[1]);
                }
            }
            
            // Panggil API untuk update aplikasi
            const result = await updateApplication(selectedAppId, formData);
            
            if (result.application) {
                Toasts('success', 3000, 'Berhasil', 'Aplikasi berhasil diperbarui');
                setIsEditModalOpen(false);
                setSelectedAppId(null);
                setSelectedAppData(null);
                // Refresh data aplikasi
                await refresh();
            } else {
                throw new Error('Gagal memperbarui aplikasi');
            }
        } catch (error) {
            console.error('Error updating application:', error);
            Toasts('error', 3000, 'Gagal', error.message || 'Gagal memperbarui aplikasi. Silakan coba lagi.');
            // Jangan tutup modal jika error, biarkan user coba lagi
            throw error; // Re-throw agar EditAppModal tahu ada error
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
        <div className="min-h-screen">
            <div className="flex items-center justify-between">
            <BreadCrumbs manual={[
            { label: "Apps Section", path: "/admin/aplikasi/AppsSection" }
        ]}
            />
                <Button 
                    leftIcon={<CirclePlus size={16}/>} 
                    className="bg-[#AA494E] text-white rounded-xl"
                    onClick={handleAddApp}
                >
                Tambah Aplikasi
                </Button>
            </div>
            <div className="bg-white rounded-xl p-6 mt-8">
                <SearchInput 
                    placeholder="Telusuri sesuatu..."
                    className="w-full max-w-md"
                />
                <hr className="border-[#D9D9D9]/80 my-6" />
                
                {/* Table */}
                <div className="overflow-x-auto rounded-xl min-h-[200px]">
                    {isLoading ? (
                        <div className="py-12 text-center">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#AA494E]" />
                            <p className="mt-4 text-gray-600">Memuat data aplikasi...</p>
                        </div>
                    ) : error ? (
                        <div className="py-12 text-center">
                            <p className="text-red-600 mb-4">{error}</p>
                            <Button className="bg-[#AA494E] text-white rounded-lg px-4 py-2" onClick={refresh}>
                                Coba Lagi
                            </Button>
                        </div>
                    ) : apps.length === 0 ? (
                        <div className="py-12 text-center text-gray-500">
                            Belum ada data aplikasi.
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="bg-[#AA494E] text-white">
                                    <th className="px-4 py-3 text-left text-sm font-medium">Gambar</th>
                                    <th className="px-4 py-3 text-left text-sm font-medium">Nama Aplikasi</th>
                                    <th className="px-4 py-3 text-left text-sm font-medium">Deskripsi</th>
                                    <th className="px-4 py-3 text-left text-sm font-medium">Lead & Status</th>
                                    <th className="px-4 py-3 text-center text-sm font-medium">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {apps.map((app) => (
                                    <tr key={app.id} className="border-b border-gray-200 hover:bg-gray-50">
                                        <td className="px-4 py-4">
                                            <div className="relative w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                                <img 
                                                    src={app.image} 
                                                    alt={app.name}
                                                    className="w-12 h-12 object-cover rounded"
                                                />
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="font-medium text-gray-900">{app.name}</div>
                                            <p className="text-xs text-gray-500">{app.section?.title || '-'}</p>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm text-gray-600 max-w-xs">
                                                {app.description || "Tidak ada deskripsi"}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm text-gray-700">
                                                <span className="block text-xs text-gray-500">Lead-in</span>
                                                {app.leadInText || "-"}
                                            </div>
                                            <div className="text-sm text-gray-700 mt-2">
                                                <span className="block text-xs text-gray-500">Status</span>
                                                <span className={app.isActive ? "text-green-600" : "text-gray-500"}>
                                                    {app.isActive ? "Aktif" : "Nonaktif"}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <ActionButton 
                                                    icon={Eye}
                                                    onClick={() => handleView(app.id)}
                                                    color="#3B82F6"
                                                    hoverBg="#EFF6FF"
                                                />
                                                <ActionButton 
                                                    icon={PencilLine}
                                                    onClick={() => handleEdit(app.id)}
                                                    color="#F0A206"
                                                    hoverBg="#EFF6FF"
                                                />
                                                <ActionButton 
                                                    icon={Trash2}
                                                    onClick={() => handleDelete(app.id)}
                                                    color="#CA2323"
                                                    hoverBg="#EFF6FF"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination Info & Controls */}
                <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-gray-600">
                        Menampilkan {apps.length} data
                    </div>
                    <Pagination currentPage={pagination.currentPage} totalPages={pagination.lastPage} onPageChange={setPage} />
                </div>
            </div>
            <div className="bg-white rounded-xl mt-4 p-3 text-white flex items center justify-end gap-3">
                <Button className="bg-[#8B8B8B] rounded-xl" onClick={handleBack}>
                    Kembali
                </Button>
                <Button className="bg-[#AA494E] rounded-xl">
                    Simpan
                </Button>
            </div>
        </div>

        {/* Add App Modal */}
        <AddAppModal
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onSave={handleSaveApp}
        />

        {/* Edit App Modal */}
        <EditAppModal
            isOpen={isEditModalOpen}
            onClose={() => {
                setIsEditModalOpen(false);
                setSelectedAppId(null);
                setSelectedAppData(null);
            }}
            onSave={handleUpdateApp}
            appData={selectedAppData}
        />

        {/* Delete Confirm Modal */}
        <DeleteConfirmModal />
        </>
    )
}

export default AppsSectionPage
