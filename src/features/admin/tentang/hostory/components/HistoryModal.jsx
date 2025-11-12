import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import ModalWrapper from "../../../../../components/ModalWrapper";
import InputField from "../../../../../components/common/InputField";
import TextareaField from "../../../../../components/common/TextareaField";

const HistoryModal = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    mode = 'add',
    initialData = null 
}) => {
    const [formData, setFormData] = useState({
        year: '',
        description: ''
    });

    useEffect(() => {
        if (isOpen) {
            if (mode === 'edit' && initialData) {
                setFormData({
                    year: initialData.year || '',
                    description: initialData.description || ''
                });
            } else {
                setFormData({ year: '', description: '' });
            }
        }
    }, [isOpen, mode, initialData]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = () => {
        if (!formData.year || !formData.description) {
            alert('Mohon lengkapi semua field yang wajib diisi');
            return;
        }
        
        onSubmit(formData);
        onClose();
    };

    const modalTitle = mode === 'edit' ? 'Edit Perjalanan' : 'Tambah Perjalanan Baru';
    const modalDescription = mode === 'edit' 
        ? 'Tambahkan (maksimal 3) perjalanan yang menarik dan telah diraih' 
        : 'Tambahkan (maksimal 3) perjalanan yang menarik dan telah diraih';
    const confirmText = mode === 'edit' ? 'Simpan' : 'Tambah';
    const iconBg = mode === 'edit' ? '#E45E14' : '#AA494E'; 
    const confirmColor = mode === 'edit' ? 'bg-[#E45E14]' : 'bg-[#AA494E]'; 

    return (
        <ModalWrapper
            isOpen={isOpen}
            onClose={onClose}
            onConfirm={handleSubmit}
            icon={<Globe size={24} />}
            iconBg={iconBg}
            title={modalTitle}
            description={modalDescription}
            confirmText={confirmText}
            cancelText="Batal"
            confirmColor={confirmColor}
            cancelColor="bg-[#A0A0A0]"
        >
            <div className="space-y-4">
                <InputField
                    label="Tahun*"
                    name="year"
                    type="date"
                    value={formData.year}
                    onChange={handleInputChange}
                    placeholder="YY"
                    required
                />
                
                <TextareaField
                    label="Deskripsi*"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Masukkan deskripsi perjalanan"
                    required
                    rows={4}
                />
            </div>
        </ModalWrapper>
    );
};

export default HistoryModal;
