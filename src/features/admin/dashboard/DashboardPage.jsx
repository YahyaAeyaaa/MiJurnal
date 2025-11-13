import React from 'react';
import FilterPeriode from './components/date';
import DashboardCard from './components/DashboardCard';
import CustomLineChart from './components/LineChart';
import CustomBarChart from './components/BarChart';
import CustomAreaChart from './components/AreaChart';
import CustomAppChart from './components/AppChart';
import TeacherBarChart from './components/TeacherBarChart';
import PopularAppsList from './components/PopularAppsList';
import { dashboardCardsData } from './data/dashboardData';
import { websiteVisitorsData, jumlahSiswaData, userData, appData, teacherData, popularAppsData } from './data/chartData';
import { ChevronLeft , ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className='min-h-screen'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h1 className='text-[25px] font-bold text-gray-800'>Dashboard</h1>
            <p className='text-gray-600'>Halo, Nama Admin, selamat datang kembali di panel admin MiJurnal.</p>
          </div>
          {/* FilterPeriode component */}
          <FilterPeriode />
        </div>

        {/* Stats Grid */}
        <div className='mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {dashboardCardsData.map((card) => (
            <DashboardCard
              key={card.id}
              title={card.title}
              value={card.value}
              icon={card.icon}
              iconBgColor={card.iconBgColor}
              showTrend={card.showTrend}
              trendValue={card.trendValue}
              trendType={card.trendType}
              trendPeriod={card.trendPeriod}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CustomLineChart data={websiteVisitorsData} />
          </div>
          <div className="lg:col-span-1">
            <CustomBarChart data={jumlahSiswaData} />
          </div>
        </div>
           <div className='mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6'>
             <CustomAreaChart data={userData} />
             <CustomAppChart data={appData} />
           </div>
           <div className='mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6'>
             <div className="lg:col-span-2">
               <TeacherBarChart data={teacherData} />
             </div>
             <div className="lg:col-span-1">
               <PopularAppsList data={popularAppsData} />
             </div>
           </div>
           <hr className='my-10 text-gray-300' />
           <div className='flex items-center justify-between'>
            <div>
           <h1 className='text-[#000405] text-[25px] font-bold'>Ulasan Pengguna</h1>
           <p className='text-[12px] text-[#000405]'>Beberapa ulasan / testimoni terbaru yang baru ditambahkan.</p>
           </div>
           <div className='grid grid-cols-2 gap-3'>
            <div className='bg-white w-[50px] h-[50px] rounded-lg flex items-center justify-center '>
              <ChevronLeft className='text-[#00B074]' />
            </div>
            <div className='bg-white w-[50px] h-[50px] rounded-lg flex items-center justify-center '>
              <ChevronRight className='text-[#00B074]' />
            </div>
           </div>
           </div>
           <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6'>
                <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-100'>
                  <div className='flex items-start justify-between mb-4'>
                    <div className='flex items-center gap-3'>
                      <img 
                        src="/images/catphoto.jpeg" 
                        alt="User Avatar" 
                        className='w-12 h-12 rounded-full object-cover'
                      />
                      <div>
                        <h3 className='font-semibold text-gray-800'>Jons Sena</h3>
                        <p className='text-xs text-gray-500'>2 hari yang lalu</p>
                      </div>
                    </div>
                    <span className='bg-[#FFEAEB] text-[#CA2323] text-xs font-medium px-3 py-1 rounded-md'>
                      Jurnal Mengajar
                    </span>
                  </div>
                  
                  <div className='grid grid-cols-2'>
                    <div>
                  <p className='text-gray-700 text-sm mb-4'>
                    Dengan MiJurnal, belajar jadi lebih terarah. Saya bisa melihat jadwal pelajaran dan tugas dengan jelas.
                  </p>
                  <div className='flex items-center mt-10'>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-gray-300'>⭐</span>
                    <span className='ml-2 text-gray-600 font-medium'>4 / 5</span>
                  </div>
                  </div>
                    <img src="/images/phone/phone2.png" alt="" />
                  </div>
                </div>
                <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-100'>
                  <div className='flex items-start justify-between mb-4'>
                    <div className='flex items-center gap-3'>
                      <img 
                        src="/images/catphoto.jpeg" 
                        alt="User Avatar" 
                        className='w-12 h-12 rounded-full object-cover'
                      />
                      <div>
                        <h3 className='font-semibold text-gray-800'>Jons Sena</h3>
                        <p className='text-xs text-gray-500'>2 hari yang lalu</p>
                      </div>
                    </div>
                    <span className='bg-orange-50 text-orange-600 text-xs font-medium px-3 py-1 rounded-md'>
                      Jurnal Siswa
                    </span>
                  </div>
                  
                  <div className='grid grid-cols-2'>
                    <div>
                  <p className='text-gray-700 text-sm mb-4'>
                    Dengan MiJurnal, belajar jadi lebih terarah. Saya bisa melihat jadwal pelajaran dan tugas dengan jelas.
                  </p>
                  <div className='flex items-center mt-10'>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-yellow-400'>⭐</span>
                    <span className='text-gray-300'>⭐</span>
                    <span className='ml-2 text-gray-600 font-medium'>4 / 5</span>
                  </div>
                  </div>
                    <img src="/images/phone/phone2.png" alt="" />
                  </div>
                </div>
           </div>
      </div>
    </div>
  );
}