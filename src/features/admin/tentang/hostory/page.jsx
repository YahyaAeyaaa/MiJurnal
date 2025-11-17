import { useNavigate } from 'react-router-dom';
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import TextArea from "../../../../components/common/TextArea";
import InputField from "../../../../components/common/InputField";
import Button from "../../../../components/common/Button";
import ActionButtons from '../components/ActionButtons';
import { CARD_STYLES } from '../constants/tentangConstants';
import { historyData } from './data/historyData';
import RichTextEditor from "../../../../components/common/RichTextEditor";

const HistoryPage = () => {
    const navigate = useNavigate();

    const handleTableHistoryClick = () => {
        // Navigate to TablePage - you can adjust the path as needed
        navigate('/admin/tentang/history/table');
    };

    return (
        <div className="min-h-screen">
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
            
                {/* Card Header */}
                <div className={`${CARD_STYLES.MAIN} p-6`}>
                <div className="flex gap-4 items-center justify-between">
                    <div>
                    <h2 className="font-bold text-[15px]">
                        Section History Tentang Kami
                    </h2>
                    <p className="text-gray-500 text-[12px]">
                        Akan tampil di bawah section sponsor tentang kami.
                    </p>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-[18px] h-[18px] rounded-full bg-gradient-to-r from-[#E45E14] to-[#CA2323] flex items-center justify-center text-white font-bold">i</div>
                        <div className="flex items-center">
                        <p className="text-[12px] text-[#000000]/40">Klik kata</p>
                        <button 
                            onClick={handleTableHistoryClick}
                            className="mx-1 text-[12px] font-bold text-transparent bg-gradient-to-b from-[#E45E14] to-[#CA2323] bg-clip-text hover:opacity-80 transition-opacity cursor-pointer"
                        >
                            Table History
                        </button>
                        <p className="text-[12px] text-[#000000]/40">untuk menuju section tabel history.</p>
                        </div>
                    </div>
                </div>
                <hr className='border-[#D9D9D9]/80 my-6'/>

                {/* Form */}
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
                    </div>

                    <div className={`${CARD_STYLES.MAIN} p-6 my-8`}>
                        <h3 className="font-bold text-[15px]">Section Presentase</h3>
                        <p className="text-[12px] text-xm text-gray-500">Akan tampil di bawah section sponsor tentang kami.</p>
                        <hr className='border-[#D9D9D9]/80 my-6'/>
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
                    </div>
                    <div className={`${CARD_STYLES.MAIN} p-6 my-8`}>
                    <h3 className="font-bold text-[15px]">Section Komitmen Aplikasi</h3>
                        <p className="text-[12px] text-xm text-gray-500">Akan tampil di bawah section sponsor tentang kami.</p>
                        <hr className='border-[#D9D9D9]/80 my-6'/>
                    {/* Sponsor Description Section */}
                    <div className="mb-6">
                        <TextArea
                            label="Deskripsi Singkat Komitmen Aplikasi"
                            name="sponsorDescription"
                            value={historyData.sponsorDescription}
                            placeholder="Masukkan deskripsi singkat sebagai pembuka sponsor"
                            required={true}
                            rows={3}
                        />
                    </div>
                    <RichTextEditor
                            label="Deskripsi Utama & Tambahan*"
                            name="sponsorDescription"
                            value={historyData.sponsorDescription}
                            placeholder="Masukkan deskripsi singkat sebagai pembuka sponsor"
                            required={true}
                            rows={3}
                        />
                    </div>
                

            {/* Action Buttons */}
            <div className={`${CARD_STYLES.ACTION} mt-5`}>
                <ActionButtons />
            </div>
        </div>
    );
};

export default HistoryPage;