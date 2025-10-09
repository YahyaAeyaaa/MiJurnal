import React from 'react'
import Button from '../../../components/common/Button'
// import FeaturesSection from '../sections/FeaturesSection'

const JurnalSiswa = () => {
  return (
    <>
    <div className='bg-whitew-full h-[681px] relative'>
      <div className='absolute w-full h-[230px] bg-red-200/60 blur-xl'>
      </div>
      <div className='relative z-10 flex items-center h-full px-16'>
        <div className='flex-1 max-w-2xl'>
          <h1 className='text-5xl font-bold text-gray-900 mb-6 leading-tight'>
            Belajar lebih teratur dan menyenangkan dengan{' '}
            <span className=''>Jurnal Siswa</span> di <span className='text-[#CA2323]'>Mi</span><span className='text-[#E45E14]'>Jurnal</span>
          </h1>
          <p className='text-lg text-gray-700 mb-8 leading-relaxed'>
            Di MiJurnal, guru dan siswa bisa mengatur kelas, tugas, serta catatan pembelajaran dengan praktis. 
            Semua jadi lebih teratur dan menyenangkan.
          </p>
          <div className='flex gap-4'>
            <Button 
              className='bg-orange-500 text-white px-8 rounded-xl font-semibold hover:bg-orange-600 transition-colors'
            >
              Jelajahi Aplikasi
            </Button>
            <Button 
              className='bg-white border-2 border-orange-500 rounded-xl px-6  font-semibold hover:bg-orange-50 transition-colors flex items-center gap-2 flex-items-center justify-center'
            >
              <img src="/images/backgrounds/google-play.png" alt="Google Play" className='w-6 h-6'/>
              <div>
              <p className='text-xs'>DAPATKAN DI</p>
              <p className='font-extrabold text-md'>Google Play</p>
              </div>
            </Button>
          </div>
        </div>
      </div>
      <img 
        src="/images/backgrounds/Ellipse1.png" 
        alt="Background Ellipse" 
        className="absolute left-0 -top-25 blur-2xl w-[560px] h-[560px]"
      />
      <img 
        src="/images/backgrounds/Rectangle4.png" 
        alt="Background Ellipse" 
        className="absolute left-0 -top-10 w-[178px] h-[120px] -rotate-8"
      />
      <img 
        src="/images/backgrounds/Rectangle5.png" 
        alt="Background Ellipse" 
        className="absolute left-215 top-25 rotate-45 w-30 blur-lg"
      />
      <img 
        src="/images/backgrounds/Ellipse3.png" 
        alt="Background Ellipse" 
        className="absolute left-0 w-[200px] h-[200px] bottom-25 blur-2xl"
      />
      <img 
        src="/images/backgrounds/Ellipse2.png" 
        alt="Background Ellipse" 
        className="absolute left-254 bottom-0 w-[450px] h-[500px] blur-2xl"
      />
      <img 
        src="/svg/photos1.svg" 
        alt="Background Ellipse" 
        className="absolute left-185 top-15"
      />
      <img 
        src="/svg/HeroItems.svg" 
        alt="Background Ellipse" 
        className="absolute right-40 bottom-0 rotate-45 w-[110px] h-[110px]"
      />
    </div>
    {/* <FeaturesSection /> */}
    </>
  )
}

export default JurnalSiswa
