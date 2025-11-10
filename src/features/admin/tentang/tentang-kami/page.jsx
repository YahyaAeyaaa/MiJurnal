import React from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import FormSection from '../components/FormSection';
import ActionButtons from '../components/ActionButtons';
import { CARD_STYLES } from '../constants/tentangConstants';
import { tentangKamiData } from './data/tentangKamiData';

const Tentang = () => {
  const breadcrumbItems = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Pengaturan Landing Page', path: '/admin/beranda' },
    { label: 'Tentang Kami', path: '/admin/tentang' }
  ];

  return (
    <div className="min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Section Tentang, Cerita Kami  & Pencapaian
          </h1>
          <BreadCrumbs />
        </div>

        {/* Main Content */}

          <form className="space-y-8">
            <FormSection
              title="Section Tentang Kami"
              description="Akan tampil di awal halaman tentang kami."
              richTextProps={{
                label: "Deskripsi Tentang Kami",
                name: "deskripsiHalaman1",
                value: tentangKamiData.deskripsiHalaman1,
                placeholder: "Masukkan deskripsi sebagai pendukung judul yang Anda buat",
                required: true,
                height: "200px"
              }}
              fileInputProps={{
                label: "Masukkan Gambar",
                name: "gambarHalaman1",
                required: true
              }}
            />

            <FormSection
              title="Section Cerita Kami"
              description="Akan tampil di halaman ke-2 tentang kami."
              richTextProps={{
                label: "Deskripsi Cerita Kami*",
                name: "deskripsiHalaman2",
                value: tentangKamiData.deskripsiHalaman2,
                placeholder: "Masukkan deskripsi sebagai pendukung judul yang Anda buat",
                required: true,
                height: "200px"
              }}
              fileInputProps={{
                label: "Masukkan Gambar",
                name: "gambarHalaman2",
                required: true
              }}
            />

            <FormSection
              title="Section Pencapaian"
              description="Akan tampil di halaman ke-3 tentang kami."
              richTextProps={{
                label: "Deskripsi Pencapaian",
                name: "deskripsiPencapaian",
                value: tentangKamiData.deskripsiPencapaian,
                placeholder: "Masukkan deskripsi pencapaian sebagai pendukung judul yang Anda buat",
                required: true,
                rows: 6
              }}
            />
          </form>

        {/* Action Buttons Card */}
        <div className={`${CARD_STYLES.ACTION} mt-6`}>
          <ActionButtons />
        </div>
      </div>
  );
};

export default Tentang;