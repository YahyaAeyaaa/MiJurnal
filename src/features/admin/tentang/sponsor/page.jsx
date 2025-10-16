import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import TextArea from "../../../../components/common/TextArea";
import FileInput from "../../../../components/common/FileInput";
import Button from "../../../../components/common/Button";
import { sponsorData } from './data/sponsorData';

const SponsorPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Header and Breadcrumb */}
            <div className="mb-6">
                <BreadCrumbs 
                    manual={[
                        { label: "Pengaturan Landing Page", path: "#" },
                        { label: "Daftar Aplikasi", path: "#" },
                        { label: "Section Sponsore Tentang Kami", path: "#" }
                    ]}
                />
            </div>

            {/* Main Content Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                {/* Card Header */}
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-2">
                        Section Sponsor Tentang Kami
                    </h2>
                    <p className="text-sm text-gray-600">
                        Akan tampil di bagian tengah di bawah section tim tentang kami.
                    </p>
                </div>

                {/* Form */}
                <form>
                    {/* Description Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi Singkat Halaman Sponsor"
                            name="description"
                            value={sponsorData.description}
                            placeholder="Masukkan deskripsi singkat sebagai pembuka sponsor"
                            required={true}
                            rows={4}
                        />
                    </div>

                    {/* Image Upload Section */}
                    <div className="mb-6">
                        <FileInput
                            label="Masukkan Gambar Sponsor"
                            name="sponsorImage"
                            required={true}
                            accept="image/*"
                            showPreview={true}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Gambar akan tampil sebagai sponsor yang bekerja sama dengan MiJurnal
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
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
                </form>
            </div>
        </div>
    );
};

export default SponsorPage;