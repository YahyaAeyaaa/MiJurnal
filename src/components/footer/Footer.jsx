import React from 'react'
import FooterHeader from './components/FooterHeader'
import FooterContent from './components/FooterContent'
import { useFooter } from '../../features/admin/beranda/hooks/useFooter'
import LoadingSpinner from '../LoadingSpinner';

const Footer = () => {
  const { footer, loading: loadingFooter } = useFooter();
  if (loadingFooter || !footer) return <LoadingSpinner />;
  return (
    <div className='p-16'>
      <FooterHeader footer={footer} />
      <hr className='border-t border-[#C1C7CD] my-6 md:my-12' />
      <FooterContent footer={footer} />
      <hr className='border-t border-[#C1C7CD] my-6 md:my-12' />
      <div className="flex justify-center md:justify-start items-center text-sm inter">
        <p>MiJurnal @ 2025. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
