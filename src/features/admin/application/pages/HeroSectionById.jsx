import { useNavigate, useParams } from "react-router-dom"
import BreadCrumbs from "../../../../components/common/BreadCrumbs"
import InfoBar from "../../../../components/common/InfoBar"
import FileInput from "../../../../components/common/FileInput"
import InputField from "../../../../components/common/InputField"
import TextareaField from "../../../../components/common/TextareaField" 
import Button from "../../../../components/common/Button"

const HeroSection = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    const handleBack = () => {
        navigate(`/admin/aplikasi/detail/${id}`)
    }
    return (
        <>
        <div className="min-h-screen">
        <div className='mb-6'>
        <BreadCrumbs manual={[
            { label: "Hero Section", path: "/admin/aplikasi/hero-section" }
        ]} />
        <div className="bg-white p-5 rounded-xl mt-6">
            <p className="text-[15px] font-bold text-[#000405]">Hero Section</p>
            <p className="text-[12px] text-[#000405]/60">Akan tampil di bagian paling atas halaman detail aplikasi.</p>
            <hr className="border-[#D9D9D9]/80 my-6"/>
            <FileInput label="Background Image" name="background_image" required />
            <InputField label="Masukkan Headline" placeholder="Masukkan Headline Landing Page" name="title" required />
            <TextareaField label="Description" placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat" name="description" required />
            <InputField label="Label Tombol CTA" placeholder="Masukkan label untuk tombol CTA" name="cta" required />
            <InputField label="Link Download Play Store" placeholder="Masukkan link untuk download aplikasi di Google Play Store" name="link" required />
        </div>
        <div className="bg-white p-5 rounded-xl mt-6 text-white flex items-center justify-end">
            <Button className="bg-[#8B8B8B] rounded-xl mx-3 my-2" onClick={handleBack}>Kembali</Button>
            <Button className="bg-[#AA494E] rounded-xl mx-3 my-2">Simpan</Button>
        </div>
        </div>
        </div>
        </>
    )
}

export default HeroSection