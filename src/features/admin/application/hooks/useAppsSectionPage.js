import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../services/useApplications";
import { createApplication, getApplicationById, updateApplication, deleteApplication } from "../services/applicationService";
import { Toasts } from "../../../../utils/Toast";
import { useDeleteModal } from "../../../../store/useDeleteModal";

/**
 * Custom hook for managing Apps Section page
 * Handles all business logic: state management, API calls, and form handling
 */
export const useAppsSectionPage = () => {
    const navigate = useNavigate();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedAppId, setSelectedAppId] = useState(null);
    const [selectedAppData, setSelectedAppData] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingAppData, setIsLoadingAppData] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const { apps, isLoading, error, pagination, refresh, setPage } = useApplications(1, searchTerm);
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

    /**
     * Prepare FormData with gradient colors
     */
    const prepareFormData = (appData) => {
        const formData = new FormData();
        
        // Tambahkan image jika ada (bisa File baru atau tetap pakai yang lama)
        if (appData.image instanceof File) {
            formData.append('image', appData.image);
        }
        
        // Tambahkan data lainnya
        formData.append('name', appData.name.trim());
        formData.append('description', appData.description.trim());
        formData.append('lead_in_text', appData.name.trim());
        
        // Parse warna gradient (format: "color1 ~ color2")
        if (appData.color) {
            const colors = appData.color.split(' ~ ');
            if (colors.length === 2) {
                formData.append('text_color', colors[0].trim());
                formData.append('color_gradient_start', colors[0].trim());
                formData.append('color_gradient_end', colors[1].trim());
            }
        } else if (appData.color1 && appData.color2) {
            formData.append('text_color', appData.color1.trim());
            formData.append('color_gradient_start', appData.color1.trim());
            formData.append('color_gradient_end', appData.color2.trim());
        } else if (appData.color1) {
            formData.append('text_color', appData.color1.trim());
            formData.append('color_gradient_start', appData.color1.trim());
            formData.append('color_gradient_end', appData.color1.trim());
        } else {
            throw new Error('Warna harus diisi');
        }
        
        return formData;
    };

    const handleSaveApp = async (appData) => {
        setIsSaving(true);
        try {
            // Validasi image untuk create (harus ada)
            if (!(appData.image instanceof File)) {
                throw new Error('Gambar aplikasi harus diisi');
            }

            const formData = prepareFormData(appData);
            
            // Set default values
            formData.append('button_text', 'Selengkapnya');
            formData.append('is_active', '1');
            
            // Panggil API untuk create aplikasi
            const result = await createApplication(formData);
            
            if (result.application) {
                Toasts('success', 3000, 'Berhasil', 'Aplikasi berhasil ditambahkan');
                setIsAddModalOpen(false);
                await refresh();
            } else {
                throw new Error('Gagal membuat aplikasi');
            }
        } catch (error) {
            console.error('Error saving application:', error);
            Toasts('error', 3000, 'Gagal', error.message || 'Gagal menambahkan aplikasi. Silakan coba lagi.');
            throw error; // Re-throw agar AddAppModal tahu ada error
        } finally {
            setIsSaving(false);
        }
    };

    const handleUpdateApp = async (appData) => {
        if (!selectedAppId) return;
        
        setIsSaving(true);
        try {
            const formData = prepareFormData(appData);
            
            // Set default values
            formData.append('button_text', 'Selengkapnya');
            formData.append('is_active', appData.isActive ? '1' : '0');
            
            // Panggil API untuk update aplikasi
            const result = await updateApplication(selectedAppId, formData);
            
            if (result.application) {
                Toasts('success', 3000, 'Berhasil', 'Aplikasi berhasil diperbarui');
                setIsEditModalOpen(false);
                setSelectedAppId(null);
                setSelectedAppData(null);
                await refresh();
            } else {
                throw new Error('Gagal memperbarui aplikasi');
            }
        } catch (error) {
            console.error('Error updating application:', error);
            Toasts('error', 3000, 'Gagal', error.message || 'Gagal memperbarui aplikasi. Silakan coba lagi.');
            throw error; // Re-throw agar EditAppModal tahu ada error
        } finally {
            setIsSaving(false);
        }
    };

    const closeAddModal = () => {
        setIsAddModalOpen(false);
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false);
        setSelectedAppId(null);
        setSelectedAppData(null);
    };

    return {
        // State
        apps,
        isLoading,
        error,
        pagination,
        searchTerm,
        isAddModalOpen,
        isEditModalOpen,
        selectedAppId,
        selectedAppData,
        isSaving,
        isLoadingAppData,
        isDeleting,
        
        // Handlers
        handleAddApp,
        handleEdit,
        handleView,
        handleDelete,
        handleBack,
        handleSaveApp,
        handleUpdateApp,
        closeAddModal,
        closeEditModal,
        setSearchTerm,
        setPage,
        refresh,
    };
};

