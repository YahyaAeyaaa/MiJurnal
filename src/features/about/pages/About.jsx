import React from 'react';
import Button from '../../../components/common/Button';
import JourneyCard from '../components/JourneyCard';
import journeyData from '../data/journeyData.json';

export default function MiJurnalAbout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Tentang Kami Section */}
        <section className="mb-5">
          <div className="flex gap-12 items-start">
            <div className="flex flex-col items-center gap-4 flex-shrink-0">
              <div className="shadow-2xl w-[64.41px] h-[57.34px] bg-gradient-to-r from-[#E45E14] to-[#CA2323]" style={{ maskImage: 'url(/svg/Vector6.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskImage: 'url(/svg/Vector6.svg)', WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center' }} />
              <svg width="8" height="500">
                <line x1="1" y1="0" x2="1" y2="500" stroke="#E45E14" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="mb-4">
                <h2 className="text-[20px] font-semibold text-[#D22027]">TENTANG KAMI</h2>
              </div>
              <div className="flex gap-8 items-center">
                <div className="flex-1">
                  <p className="text-black/70 text-[24px]">
                  MiJurnal adalah platform digital yang dirancang untuk mendukung guru dan siswa dalam proses belajar mengajar. Kami percaya bahwa pendidikan yang teratur dan terkelola dengan baik akan melahirkan generasi unggul. Dengan fitur-fitur seperti jurnal mengajar, daftar pelajaran, pengingat, hingga pengelolaan tugas, MiJurnal membantu menciptakan pengalaman belajar yang lebih efisien, kolaboratif, dan menyenangkan bagi semua.
                  </p>
                    <p className="text-black/70 leading-relaxed text-[20px] mt-6">
                    Sejak awal, MiJurnal hadir dengan keyakinan bahwa teknologi mampu mempermudah proses pendidikan dan membuka ruang belajar yang lebih efektif. Kami berkomitmen untuk menghadirkan solusi inovatif yang membantu guru mengajar lebih terstruktur serta mendukung siswa belajar lebih terarah, demi tercapainya pendidikan yang berkualitas dan berkelanjutan.
                    </p>
                </div>
                <div>
                    <div className=" w-full h-90 ">
                      <img 
                        src="/svg/Group1eh.svg" 
                        alt="Students studying" 
                        className="w-full h-full"
                      />
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Cerita Kami Section */}
        <section>
          <div className="flex gap-12 items-start">
            <div className="flex flex-col items-center gap-4 flex-shrink-0">
              <div className="shadow-2xl w-[64.41px] h-[57.34px] bg-gradient-to-r from-[#E45E14] to-[#CA2323]" style={{ maskImage: 'url(/svg/Vector6.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskImage: 'url(/svg/Vector6.svg)', WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center' }} />
              <svg width="8" height="3500">
                <line x1="1" y1="0" x2="1" y2="4000" stroke="#E45E14" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="mb-4">
                <h2 className="text-[20px] font-semibold text-[#E45E14]">CERITA KAMI</h2>
              </div>

              <div className="flex gap-8 items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-700 text-lg leading-relaxed">
                  Perjalanan MiJurnal dimulai dari kepedulian terhadap pentingnya pencatatan dan pengelolaan pembelajaran yang lebih teratur. Dengan visi menghadirkan solusi digital yang bermanfaat bagi guru dan siswa, kami membangun platform yang menghubungkan kebutuhan mengajar dan belajar dalam satu sistem terpadu. Seiring waktu, MiJurnal berkembang menjadi wadah yang mendukung kolaborasi, keteraturan, dan efektivitas dalam dunia pendidikan.
                  </p>
                </div>
                  <img 
                    src="/svg/Group2eh.svg" 
                    alt="Library shelves" 
                    className="w-[445px] h-[550px] -mt-7"
                  />
              </div>
              <div>
              <p className='font-semibold text-[32px] text-black/70'>Sejak saat itu...</p>
              <div className='mt-6 flex items-center justify-start gap-4 w-200'>
                <p className='text-black/70 text-[32px] font-semibold'>
                MiJurnal telah digunakan oleh banyak guru dan siswa untuk mencatat, memantau, serta mengembangkan proses belajar mengajar di berbagai sekolah.
                </p>
                <img src="/svg/medal-star.svg" alt="medal-star" />
              </div>
              </div>
              <div className='w-[1000px] h-[192px] mt-35 text-center'>
                <p className='text-[32px] font-bold'>
                Setiap tahun, MiJurnal terus berkembang menghadirkan fitur-fitur baru yang memudahkan guru dan siswa dalam proses belajar mengajar.</p>
              </div>
              <div className='mt-40'>
                <img src="/svg/Frame43871.svg" alt="Frame43871" />
              </div>
              <div className='mt-50 flex items-center justify-center gap-4'>
                <p className='text-[24px] font-medium'>
                …dipercaya oleh ratusan sekolah, dari tingkat dasar hingga menengah, dan akan terus bertambah…
                <div className="shadow-2xl w-[64.41px] h-[57.34px] bg-gradient-to-r from-[#E45E14] to-[#CA2323]" style={{ maskImage: 'url(/svg/Vector6.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskImage: 'url(/svg/Vector6.svg)', WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center' }} />
                </p>
                <img src="/svg/Frame3264.svg" alt="Frame3264" className='w-[590px] h-[558px]' />
              </div>
              <div className='mt-39'>
                <p className='text-[24px] font-semibold mb-4'>Perjalanan Kami...</p>
                <img src="/svg/star.svg" alt="starr" className='mb-4' />
                <div className='flex items-center justify-start gap-4'>
                  {journeyData.map((journey) => (
                    <JourneyCard 
                      key={journey.id}
                      year={journey.year}
                      description={journey.description}
                    />
                  ))}
                </div>
                <div className='flex items-center justify-between gap-4 w-[1054px] h-[209px] mt-50'>
                  <p className='text-[24px] font-medium'>
                  Semua upaya ini membantu MiJurnal meraih kepercayaan tinggi dari guru dan siswa, dengan tingkat kepuasan pengguna yang terus meningkat serta hubungan yang terjaga dalam jangka panjang.
                  </p>
                  <div className="flex items-center gap-4">
                  {/* Lingkaran dengan persentase */}
                  <div className="w-[209px] h-[209px] rounded-full border-4 border-orange-600 flex items-center justify-center">
                    <span className="text-4xl font-bold text-orange-600">93%</span>
                  </div>
                  
                  {/* Ikon panah (opsional) */}
                  <div className="flex flex-col gap-2">
                    <svg className="w-12 h-12 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <div className="h-1 w-12 bg-red-300 rounded"></div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="-mx-8.5">
          <div className="bg-gradient-to-bl from-[#CA2323] to-[#E45E14] rounded-3xl px-13 w-[1345px] h-[1510px]">
            <div className="flex gap-12 items-start">
              <div className="flex flex-col items-center flex-shrink-0">
              <svg width="2" height="40">
                  <line x1="1" y1="0" x2="1" y2="500" stroke="white" strokeWidth="2" />
                </svg>
              <div className="w-6 h-6 bg-white rounded-full"></div>
                <svg width="2" height="1289">
                  <line x1="1" y1="0" x2="1" y2="1299" stroke="white" strokeWidth="2" />
                </svg>
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <div className="flex-1 text-white mt-10">
                <div className="mb-8">
                  <div className='w-[1050px] h-[125px] mb-20'>
                  <h2 className="text-[40px] font-medium mb-4">
                    Kini, MiJurnal berkomitmen untuk terus mendukung guru dan siswa dalam menciptakan pembelajaran yang lebih teratur dan bermakna.
                  </h2>
                  </div>
                  <div className='w-[1050px] h-[125px]'>
                  <p className="text-white/90 leading-relaxed text-[20px]">
                  Komitmen kami untuk mendukung dunia pendidikan semakin kuat. MiJurnal hadir sebagai solusi digital yang terus berkembang, menghadirkan inovasi untuk membantu guru dalam mencatat, mengelola, dan merencanakan pembelajaran, sekaligus memudahkan siswa dalam belajar lebih teratur. Dengan tujuan menciptakan pengalaman belajar mengajar yang efektif, terarah, dan bermakna, kami percaya MiJurnal dapat menjadi mitra terbaik dalam membangun generasi unggul di masa depan.
                  </p>
                  </div>
                </div>
                <div className='flex items-center justify-center mt-20'>
                  <img src="/svg/Group3265.svg" alt="" />
                </div>
                <div className='w-[943px] h-[276px] mx-auto'>
                  <p className='text-center text-[61.33px] font-bold'>
                  Ayo bersama wujudkan perjalanan belajar mengajar yang lebih teratur
                  </p>
                </div>
                <div className='flex justify-center mt-8'>
                  <Button 
                    className='bg-white border-2 border-orange-500 rounded-xl px-4 md:px-6 font-semibold hover:bg-orange-50 transition-colors flex items-center gap-2 justify-center'
                  >
                    <img src="/images/backgrounds/google-play.png" alt="Google Play" className='w-6 h-6'/>
                    <div>
                      <p className='text-xs text-black'>DAPATKAN DI</p>
                      <p className='font-extrabold text-sm md:text-md text-black'>Google Play</p>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}