import { useState } from 'react';
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";
import HistoryModal from './components/HistoryModal';
import InfoSection from './components/InfoSection';
import HistoryTable from './components/HistoryTable';
import { TABLE_CONFIG } from './constants/tableConstants';
import { historyData } from './data/historyData';

const TablePage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = TABLE_CONFIG.ITEMS_PER_PAGE;
    

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [editingItem, setEditingItem] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deletingItem, setDeletingItem] = useState(null);

    const totalPages = Math.ceil(historyData.journeyItems.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = historyData.journeyItems.slice(indexOfFirstItem, indexOfLastItem);
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOpenAddModal = () => {
        setModalMode('add');
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (item) => {
        setModalMode('edit');
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
    };

    const handleSubmit = (formData) => {
        if (modalMode === 'add') {
            console.log('Tambah data:', formData);
        } else {
            console.log('Edit data:', formData, 'Item:', editingItem);
        }
    };

    const handleOpenDeleteModal = (item) => {
        setDeletingItem(item);
        setIsDeleteModalOpen(true);
    };

    const handleCloseDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setDeletingItem(null);
    };

    const handleConfirmDelete = () => {
        console.log('Hapus data:', deletingItem);
        handleCloseDeleteModal();
    };

    return (
        <div className="min-h-screen">
            <BreadCrumbs 
                manual={[
                    { label: "Tentang", path: "/admin/tentang" },
                    { label: "Section Tabel History", path: "#" }
                ]} 
            />
            <InfoSection onAddClick={handleOpenAddModal} />
            
            <HistoryTable
                currentItems={currentItems}
                indexOfFirstItem={indexOfFirstItem}
                indexOfLastItem={indexOfLastItem}
                totalItems={historyData.journeyItems.length}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onEdit={handleOpenEditModal}
                onDelete={handleOpenDeleteModal}
            />

            <HistoryModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                mode={modalMode}
                initialData={editingItem}
            />

            <DeleteConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
            />
        </div>
    )
}

export default TablePage;