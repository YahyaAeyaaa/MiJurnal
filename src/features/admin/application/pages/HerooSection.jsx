import BreadCrumbs from "../../../../components/common/BreadCrumbs"
import { useNavigate } from "react-router-dom"
import FileInput from "../../../../components/common/FileInput"
import InputField from "../../../../components/common/InputField"
import TextareaField from "../../../../components/common/TextareaField" 
import Button from "../../../../components/common/Button"
import LoadingSpinner from "../../../../components/LoadingSpinner"
import { useHeroSectionForm } from "../hooks/useHeroSectionForm"

const HeroSection = () => {
    const navigate = useNavigate()
    const {
        formData,
        formErrors,
        isSubmitting,
        isLoading,
        error,
        heroData,
        handleInputChange,
        handleFileChange,
        handleSubmit,
        handleBack,
    } = useHeroSectionForm({
        onSuccess: () => navigate("/admin/aplikasi"),
    })

    if (isLoading && !heroData) {
        return (
            <div className="min-h-screen">
                <LoadingSpinner text="Memuat data hero section..." />
            </div>
        )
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
            
            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <FileInput 
                    label="Background Image" 
                    name="image" 
                    required
                    value={formData.image}
                    onChange={handleFileChange}
                    error={formErrors.image}
                />
                <InputField 
                    label="Masukkan Headline" 
                    placeholder="Masukkan Headline Landing Page" 
                    name="title" 
                    required 
                    value={formData.title}
                    onChange={handleInputChange}
                    error={formErrors.title}
                />
                <TextareaField 
                    label="Description" 
                    placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat" 
                    name="description" 
                    required 
                    value={formData.description}
                    onChange={handleInputChange}
                    error={formErrors.description}
                />
                
                <div className="bg-white p-5 rounded-xl mt-6 text-white flex items-center justify-end">
                    <Button 
                        type="button"
                        className="bg-[#8B8B8B] rounded-xl mx-3 my-2" 
                        onClick={handleBack}
                        disabled={isSubmitting}
                    >
                        Kembali
                    </Button>
                    <Button 
                        type="submit"
                        className="bg-[#AA494E] rounded-xl mx-3 my-2"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Menyimpan..." : "Simpan"}
                    </Button>
                </div>
            </form>
        </div>
        </div>
        </div>
        </>
    )
}

export default HeroSection