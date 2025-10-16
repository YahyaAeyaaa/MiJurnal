import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import TextArea from "../../../../components/common/TextArea";
import InputField from "../../../../components/common/InputField";
import FileInput from "../../../../components/common/FileInput";
import Button from "../../../../components/common/Button";
import { Pencil, Trash2, CirclePlus } from 'lucide-react';
import { historyData } from './data/historyData';

const HistoryPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Header and Breadcrumb */}
            <div className="mb-6">
                <BreadCrumbs 
                    manual={[
                        { label: "Pengaturan Landing Page", path: "#" },
                        { label: "Daftar Aplikasi", path: "#" },
                        { label: "Hero Section", path: "#" }
                    ]}
                />
            </div>

            {/* Main Content Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                {/* Card Header */}
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-2">
                        Section History Tentang Kami
                    </h2>
                    <p className="text-sm text-gray-600">
                        Akan tampil di bawah section sponsor tentang kami.
                    </p>
                </div>

                {/* Form */}
                <form>
                    {/* Journey Title Section */}
                    <div className="mb-6">
                        <InputField
                            label="Judul Perjalanan"
                            name="journeyTitle"
                            value={historyData.journeyTitle}
                            placeholder="Masukkan judul perjalanan aplikasi"
                            required={true}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Contoh: 'Perjalanan Kami' / 'Visi Perjalanan Kami'...
                        </p>
                    </div>

                    {/* Add New Journey Button */}
                    <div className=" flex justify-end">
                        <Button
                            type="button"
                            className="bg-white rounded-lg transition-colors flex items-center gap-2 hover:bg-gray-50"
                        >
                            <p className="text-transparent bg-gradient-to-b from-[#E45E14] to-[#CA2323] bg-clip-text font-medium flex items-center gap-2">
                                <CirclePlus size={16} className="text-[#E45E14]" />
                                Tambah Perjalanan Baru
                            </p>
                        </Button>
                    </div>

                    {/* Journey Table */}
                    <div className="mb-6">
                        <div className="overflow-x-auto">
                            <table className="w-full border border-gray-200 rounded-lg">
                                <thead className="bg-[#AA494E] text-white">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-sm font-medium">No</th>
                                        <th className="px-4 py-3 text-left text-sm font-medium">Tahun</th>
                                        <th className="px-4 py-3 text-left text-sm font-medium">Deskripsi</th>
                                        <th className="px-4 py-3 text-left text-sm font-medium">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {historyData.journeyItems.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm text-gray-900">{index + 1}</td>
                                            <td className="px-4 py-3 text-sm text-gray-900">{item.year}</td>
                                            <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                                            <td className="px-4 py-3 text-sm text-gray-900">
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        className="text-[#F0A206] w-8 h-8 p-2 border border-[#F0A206] rounded-lg flex items-center justify-center"
                                                    >
                                                        <Pencil size={16} className="text-[#F0A206]"/>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="text-red-600 hover:text-red-800 w-8 h-8 p-2 border border-red-600 rounded-lg flex items-center justify-center"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* App Description Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi Singkat Presentase Aplikasi"
                            name="appDescription"
                            value={historyData.appDescription}
                            placeholder="Masukkan deskripsi singkat sebagai presentase aplikasi"
                            required={true}
                            rows={3}
                        />
                    </div>

                    {/* App Percentage Section */}
                    <div className="mb-6">
                        <InputField
                            label="Angka Presentase Aplikasi"
                            name="appPercentage"
                            value={historyData.appPercentage}
                            placeholder="Masukkan nominal angka % aplikasi"
                            required={true}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Contoh: '50%'
                        </p>
                    </div>

                    {/* Sponsor Description Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi Singkat Halaman Sponsor"
                            name="sponsorDescription"
                            value={historyData.sponsorDescription}
                            placeholder="Masukkan deskripsi singkat sebagai pembuka sponsor"
                            required={true}
                            rows={3}
                        />
                    </div>

                    {/* Description 1 Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi 1"
                            name="description1"
                            value={historyData.description1}
                            placeholder="Masukkan deskripsi singkat"
                            required={true}
                            rows={3}
                        />
                    </div>

                    {/* Description 2 Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi 2"
                            name="description2"
                            value={historyData.description2}
                            placeholder="Masukkan deskripsi singkat"
                            required={true}
                            rows={3}
                        />
                    </div>

                    {/* Support Image Section */}
                    <div className="mb-6">
                        <FileInput
                            label="Masukkan Gambar Pendukung Deskripsi"
                            name="supportImage"
                            required={true}
                            accept="image/*"
                            showPreview={true}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Gambar akan tampil untuk mendukung deskripsi 1 dan 2
                        </p>
                    </div>

                    {/* Closing Description Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi Penutup"
                            name="closingDescription"
                            value={historyData.closingDescription}
                            placeholder="Masukkan deskripsi singkat"
                            required={true}
                            rows={3}
                        />
                    </div>
                </form>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 w-full bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-5">
                <Button
                    type="button"
                    className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                    Kembali
                </Button>
                <Button
                    type="submit"
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    Simpan
                </Button>
            </div>
        </div>
    );
};

export default HistoryPage;