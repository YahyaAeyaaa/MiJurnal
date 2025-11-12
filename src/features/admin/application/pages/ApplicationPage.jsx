import React from 'react'
import { useNavigate } from 'react-router-dom'
import InfoBar from '../../../../components/common/InfoBar'
import BreadCrumbs from '../../../../components/common/BreadCrumbs'
import GridSection from '../../beranda/components/GridSection'
import NavCard from '../../../../components/common/NavCard'

const ApplicationPage = () => {
  const navigate = useNavigate()
  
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
          <img src="/svg/icn.svg" alt="" />
          <p className='text-[18px] font-bold text-[#000405]'>Pengaturan Halaman Daftar Aplikasi</p>
        </div>
        <hr className='border-[#D9D9D9]/80 my-6'/>
        <div className='grid lg:grid-cols-3 gap-4 justify-items-center'>
          <img src="/svg/image93.svg" alt="" />
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-10 justify-items-center'>
          <NavCard
            icon="material-symbols:star-shine-rounded"
            title="Hero Section"
            onClick={() => navigate("/admin/aplikasi/hero-section")}
          />
          <NavCard
            icon="ri:apps-2-ai-fill"
            title="Applications"
            onClick={() => navigate("/admin/aplikasi/AppsSection")}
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
          <img src="/svg/cuate.svg" alt="" />
        </div>
      </div>
      </div>
    </>
  )
}

export default ApplicationPage
