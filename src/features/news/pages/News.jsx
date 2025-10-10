import React from 'react'
import BannerLanding from '../../../components/BannerLanding'
import PreviewNews from '../section/PreviewNews';
import NewsList from '../section/NewsList';
import { useRef } from 'react';

const News = () => {
   const newsRef = useRef(null);

  const scrollToNews = () => {
    newsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className='mt-5'>
      <BannerLanding
        title="Selamat Datang di Ruang Berita Mijurnal"
        description="Jelajahi berbagai artikel dan berita yang menarik untuk dibaca!"
        buttonText="Baca Berita Sekarang"
        onButtonClick={scrollToNews}
        imageSrc="/images/newsphoto.png"
        reverse={false}
      />
      <PreviewNews />
      <div ref={newsRef}>
        <NewsList />
      </div>
    </div>
  )
}

export default News
