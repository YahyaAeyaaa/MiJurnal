import React from 'react'
import AppSection from '../components/AppSection';
import { highlightMiJurnal } from '../../../utils/highlightMiJurnal';
import Button from '../../../components/common/Button';
import { BsArrowRightCircle } from "react-icons/bs";
import appSectionsDefault from '../data/appSections.json'
import { useApplications } from '../../applications/hooks/useApplications';
import { mapApplications } from '../../applications/utils/applicationMapper';

const ApplicationSection = ({ showViewAllButton = true }) => {
  // Fetch aplikasi dari API
  const { applications, isLoading } = useApplications();

  // Transform data API ke format AppSection, fallback ke default JSON
  const appSections = applications.length > 0 
    ? mapApplications(applications) 
    : appSectionsDefault;

  return (
    <section className='mx-8 my-16 md:mx-auto md:max-w-7xl'>
      <div className="flex justify-center">
        <h1 className='text-2xl md:text-5xl md:max-w-3xl text-center font-extrabold'>{highlightMiJurnal('Pilihan aplikasi serbaguna dalam satu platform MiJurnal')}</h1>
      </div>
      {appSections.map((item, index) => (
        <AppSection
            key={item.id || index}
            {...item}
            reverse={index % 2 === 1} 
            mirror={index % 2 === 1} 
        />
      ))}

      {showViewAllButton && (
        <div className="flex justify-center">
          <Button
            to="/aplikasi"
            className="px-2 py-3 md:px-4 md:py-6 text-sm md:text-2xl font-semibold rounded-2xl transition-transform duration-200 border-2 border-primary-red text-primary-red inline-flex items-center gap-3 transition-all duration-500 ease-in-out hover:bg-primary-red hover:text-white hover:scale-105"
            rightIcon={<BsArrowRightCircle className='text-5 md:text-7' />}
          >
            Lihat Aplikasi Lainnya
          </Button>
        </div>
      )}
    </section>
  )
}

export default ApplicationSection
