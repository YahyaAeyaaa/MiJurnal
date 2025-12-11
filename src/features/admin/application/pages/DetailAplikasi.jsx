import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import InfoBar from '../../../../components/common/InfoBar'
import BreadCrumbs from '../../../../components/common/BreadCrumbs'
import NavCard from '../../../../components/common/NavCard'
import Button from '../../../../components/common/Button'
import LoadingSpinner from '../../../../components/LoadingSpinner'
import { useApplicationDetail } from '../hooks/useApplicationDetail'

const ApplicationPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { application, isLoading, error } = useApplicationDetail(id)

  const handleBack = () => {
    navigate("/admin/aplikasi/AppsSection")
  }

  if (isLoading) {
    return (
      <div className='min-h-screen'>
        <LoadingSpinner text="Memuat detail aplikasi..." />
      </div>
    )
  }

  if (error || !application) {
    return (
      <div className='min-h-screen'>
        <div className='mb-6'>
          <BreadCrumbs />
        </div>
        <div className='bg-white p-5 rounded-xl'>
          <div className='text-center py-10'>
            <p className='text-red-500 text-lg'>{error || 'Aplikasi tidak ditemukan'}</p>
            <Button 
              className='bg-[#8B8B8B] text-white rounded-xl mt-4' 
              onClick={handleBack}
            >
              Kembali
            </Button>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <>
    <div className='min-h-screen '>
      <div className='mb-6'>
        <BreadCrumbs />
        </div>
    <InfoBar
         message='Kustomisasi landing page agar sesuai kebutuhan bisnis Anda. Pilih section yang ingin diedit di bawah ini.'
      />
      <div className='mt-6 bg-white p-5 rounded-xl'>
        <div className='flex items-center justify-start gap-2'>
          <img src="/svg/material-symbols_other-admission-rounded.svg" alt="" />
          <p className='text-[18px] font-bold text-[#000405]'>Pengaturan Detail Aplikasi {application.name}</p>
        </div>
        <hr className='border-[#D9D9D9]/80 my-6'/>
        <div className='grid lg:grid-cols-4 gap-4 justify-items-center justify-center'>
          <NavCard
            icon="material-symbols:star-shine-rounded"
            title="Hero Section"
            onClick={() => navigate(`/admin/aplikasi/hero-section/${id}`)}
          />
          <NavCard
            icon="ri:apps-2-ai-fill"
            title="Feature Section"
            onClick={() => navigate(`/admin/aplikasi/feature-section/${id}`)}
          />
          <NavCard
            icon="material-symbols:reviews"
            title="Testimonial Section"
            onClick={() => navigate("/admin/beranda/testimonials")}
          />  
          <NavCard
            icon="material-symbols:contact-page-rounded"
            title="Contact"
            onClick={() => navigate("/admin/beranda/contact")}
          /> 
          </div>
        </div>
        <div className='bg-white p-5 rounded-xl mt-6 flex items-center justify-end'>
            <Button className='bg-[#8B8B8B] text-white rounded-xl' onClick={handleBack}>
                Kembali
            </Button>
        </div>
      </div>
    </>
  )
}

export default ApplicationPage
