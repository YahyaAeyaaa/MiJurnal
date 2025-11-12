import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import TextArea from "../../../../components/common/TextArea";
import FileInput from "../../../../components/common/FileInput";
import ActionButtons from '../components/ActionButtons';
import { CARD_STYLES } from '../constants/tentangConstants';
import { sponsorData } from './data/sponsorData';

const SponsorPage = () => {
    return (
        <div className="min-h-screen">
            {/* Header and Breadcrumb */}
            <div className="mb-6">
                <BreadCrumbs 
                    manual={[
                        { label: "Pengaturan Landing Page", path: "#" },
                        { label: "Daftar Aplikasi", path: "#" },
                        { label: "Section Sponsor", path: "#" }
                    ]}
                />
            </div>

            {/* Main Content Card */}
            <div className={`${CARD_STYLES.MAIN} p-6`}>
                {/* Card Header */}
                <div className="mb-6">
                    <h2 className="text-[15px] font-bold">
                    Section Sponsor
                    </h2>
                    <p className="text-xs text-gray-500">
                        Akan tampil di bagian tengah di bawah section tim tentang kami.
                    </p>
                    <hr className='border-[#D9D9D9]/80 my-6'/>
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
                </form>
            </div>
            <div className={`${CARD_STYLES.ACTION} mt-6`}>
                <ActionButtons />
            </div>
        </div>
    );
};

export default SponsorPage;