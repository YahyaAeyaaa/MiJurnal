import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CirclePlus , Eye , Pencil , Trash2 } from 'lucide-react';
import Button from '../../../../components/common/Button';
import ActionButton from '../../../../components/common/ActionButton';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import DeleteConfirmModal from '../../../../components/DeleteConfirmModal';
import AddFeatureModal from '../components/AddFeatureModal';
import { getFeaturesData } from '../data/featuresData';

const FeatureSection = () => {
    const location = useLocation();
    
    // Detect aplikasi dari URL path
    const appType = useMemo(() => {
        if (location.pathname.includes('jurnal-siswa')) {
            return 'jurnal-siswa';
        } else if (location.pathname.includes('jurnal-mengajar')) {
            return 'jurnal-mengajar';
        }
        return null;
    }, [location.pathname]);

    const [features, setFeatures] = useState([]);

    useEffect(() => {
        if (!appType) {
            setFeatures([]);
            return;
        }

        const dummyData = getFeaturesData(appType);
        setFeatures(dummyData);
    }, [appType]);

    const currentData = useMemo(() => features, [features]);

    // Get app name untuk display
    const appName = useMemo(() => {
        if (appType === 'jurnal-siswa') return 'Jurnal Siswa';
        if (appType === 'jurnal-mengajar') return 'Jurnal Mengajar';
        return 'Aplikasi';
    }, [appType]);

    // Modal states only
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const handleView = (id) => {
        console.log('View feature:', id);
    };

    const handleEdit = (id) => {
        console.log('Edit feature:', id);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsDeleteOpen(true);
    };

    const handleAddFeature = () => {
        setIsAddOpen(true);
    };

    const handleSaveFeature = (featureData) => {
        // Submit logic placeholder - add to featuresData
        console.log('Saving feature:', featureData);
        setIsAddOpen(false);
    };

    const handleConfirmDelete = () => {
        // Delete logic placeholder using deleteId
        console.log('Deleting feature:', deleteId);
        setIsDeleteOpen(false);
        setDeleteId(null);
    };

    return (
        <>
        <div className="min-h-screen">
            {/* Breadcrumb */}
                <BreadCrumbs 
                    manual={[
                        { label: appName, path: `/admin/${appType}` },
                        { label: "Feature Section" }
                    ]}
                />

            {/* Main Content */}
            <div className='mt-6'>
                <div className="bg-white rounded-lg shadow-sm">
                    {/* Header */}
                    <div className="px-6 py-4 border-b">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Feature Section - {appName}</h1>
                                <p className="text-gray-600 mt-1">Akan tampil di bagian bawah hero section detail aplikasi {appName}.</p>
                            </div>
                            <Button
                            onClick={handleAddFeature}
                            className="px-4 py-2 rounded-lg flex items-center gap-2 bg-white"
                            leftIcon={
                                <CirclePlus 
                                    size={16} 
                                    className="text-[#E45E14]"
                                />
                            }
                        >
                            <span className="bg-gradient-to-b from-[#CA2323] to-[#E45E14] bg-clip-text text-transparent font-medium">
                                Tambah Fitur Aplikasi
                            </span>
                        </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#AA494E] text-white">
                                        <tr>
                                            <th className="px-6 py-4 text-left font-medium">Gambar</th>
                                            <th className="px-6 py-4 text-left font-medium">Ikon Aplikasi</th>
                                            <th className="px-6 py-4 text-left font-medium">Nama Fitur</th>
                                            <th className="px-6 py-4 text-left font-medium">Deskripsi Fitur</th>
                                            <th className="px-6 py-4 text-left font-medium">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {currentData.length > 0 ? (
                                            currentData.map((feature) => (
                                                <tr key={feature.id} className="hover:bg-gray-50">
                                                    <td className="px-6">
                                                        <div className="relative w-19 h-19 border-2 border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                                            <img 
                                                                src={feature.image} 
                                                                alt="Feature" 
                                                                className="w-16 h-16 object-cover"
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className='relative w-19 h-19 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 '>
                                                        <div className="w-[60px] h-[60px] bg-gradient-to-b from-[#CA2323] to-[#E45E14] rounded-full flex items-center justify-center text-white">
                                                            {feature.appIcon}
                                                        </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 font-medium text-gray-900">
                                                        {feature.appName}
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-600 max-w-md">
                                                        {feature.featureDescription}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <ActionButton
                                                                onClick={() => handleView(feature.id)}
                                                                icon={Eye}
                                                                color="#3B82F6"
                                                                hoverBg="#EBF8FF"
                                                            />
                                                            <ActionButton
                                                                onClick={() => handleEdit(feature.id)}
                                                                icon={Pencil}
                                                                color="#F59E0B"
                                                                hoverBg="#FFFBEB"
                                                            />
                                                            <ActionButton
                                                                onClick={() => handleDelete(feature.id)}
                                                                icon={Trash2}
                                                                color="#EF4444"
                                                                hoverBg="#FEF2F2"
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                                    Tidak ada data features untuk aplikasi ini
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Data Info */}
                            <div className="px-6 py-4">
                                <div className="text-sm text-gray-700">
                                    Menampilkan {currentData.length} data
                                </div>
                            </div>
                        </>
                </div>
            </div>
        </div>
        {/* Add Feature Modal */}
        <AddFeatureModal
            isOpen={isAddOpen}
            onClose={() => setIsAddOpen(false)}
            onSave={handleSaveFeature}
        />

        {/* Delete Confirm Modal */}
        <DeleteConfirmModal
            isOpen={isDeleteOpen}
            onClose={() => setIsDeleteOpen(false)}
            onConfirm={handleConfirmDelete}
        />
        </>
    );
};

export default FeatureSection;