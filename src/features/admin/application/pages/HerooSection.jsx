import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import BreadCrumbs from "../../../../components/common/BreadCrumbs"
import InfoBar from "../../../../components/common/InfoBar"
import FileInput from "../../../../components/common/FileInput"
import InputField from "../../../../components/common/InputField"
import TextareaField from "../../../../components/common/TextareaField" 
import Button from "../../../../components/common/Button"
import LoadingSpinner from "../../../../components/LoadingSpinner"
import { useHeroSection } from "../services/useHeroSection"
import { getImageUrl } from "../../../../utils/image"

const HeroSection = () => {
    const navigate = useNavigate()
    const { heroData, isLoading, error, createHero, refresh } = useHeroSection()
    
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image: null
    })
    const [formErrors, setFormErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Form tidak di-populate karena ini create-only
    // heroData hanya untuk info/reference saja

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ""
            }))
        }
    }

    const handleFileChange = (e) => {
        const { name, value, error } = e.target
        if (error) {
            setFormErrors(prev => ({
                ...prev,
                [name]: error
            }))
            return
        }
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ""
            }))
        }
    }

    const validateForm = () => {
        const errors = {}
        
        if (!formData.title.trim()) {
            errors.title = "Title wajib diisi"
        }
        
        if (!formData.description.trim()) {
            errors.description = "Description wajib diisi"
        }
        
        // Image selalu required dan harus File object untuk create
        if (!formData.image) {
            errors.image = "Background image wajib diisi"
        } else if (!(formData.image instanceof File)) {
            errors.image = "Silakan upload file gambar baru"
        }
        
        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)
        
        try {
            const submitFormData = new FormData()
            submitFormData.append("title", formData.title.trim())
            submitFormData.append("description", formData.description.trim())
            
            // Image harus File object untuk create
            if (!(formData.image instanceof File)) {
                setFormErrors(prev => ({
                    ...prev,
                    image: "Silakan upload file gambar baru"
                }))
                setIsSubmitting(false)
                return
            }
            
            submitFormData.append("image", formData.image)
            
            await createHero(submitFormData)
            await refresh()
            
            // Reset form setelah berhasil create
            setFormData({
                title: "",
                description: "",
                image: null
            })
        } catch (err) {
            console.error("Error creating hero section:", err)
            console.error("Error response:", err.response?.data)
            console.error("Error status:", err.response?.status)
            
            // Handle validation errors from backend
            if (err.response?.status === 422 && err.response?.data?.errors) {
                const backendErrors = err.response.data.errors
                const formatted = {}
                Object.keys(backendErrors).forEach((key) => {
                    formatted[key] = backendErrors[key][0] || backendErrors[key]
                })
                setFormErrors(formatted)
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleBack = () => {
        navigate("/admin/aplikasi")
    }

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