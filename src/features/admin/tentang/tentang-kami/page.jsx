import React from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import InputField from '../../../../components/common/InputField';
import RichTextEditor from '../../../../components/common/RichTextEditor';
import FileInput from '../../../../components/common/FileInput';
import TextArea from '../../../../components/common/TextArea';
import Button from '../../../../components/common/Button';
import { tentangKamiData } from './data/tentangKamiData';

const Tentang = () => {
  const breadcrumbItems = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Pengaturan Landing Page', path: '/admin/beranda' },
    { label: 'Tentang Kami', path: '/admin/tentang' }
  ];

  return (
    <div className="min-h-screen bg-[#F6F6F6] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Section Halaman 1-2 & Pencapaian Tentang Kami
          </h1>
          <BreadCrumbs items={breadcrumbItems} />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Halaman 1-2 & Pencapaian
            </h2>
            <p className="text-gray-600 text-sm">
              Akan tampil di awal halaman tentang kami.
            </p>
          </div>

          <form className="space-y-8">
            {/* Halaman 1 */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Halaman 1
              </h3>
              
              <InputField
                label="Judul Halaman 1"
                name="judulHalaman1"
                value={tentangKamiData.judulHalaman1}
                placeholder="Masukkan judul halaman"
                required
              />

              <RichTextEditor
                label="Deskripsi Halaman 1"
                name="deskripsiHalaman1"
                value={tentangKamiData.deskripsiHalaman1}
                placeholder="Masukkan deskripsi sebagai pendukung judul yang Anda buat"
                required
                height="200px"
              />

              <FileInput
                label="Masukkan Gambar"
                name="gambarHalaman1"
                required
              />
            </div>

            {/* Halaman 2 */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Halaman 2
              </h3>
              
              <InputField
                label="Judul Halaman 2"
                name="judulHalaman2"
                value={tentangKamiData.judulHalaman2}
                placeholder="Masukkan judul halaman"
                required
              />

              <RichTextEditor
                label="Deskripsi Halaman 2"
                name="deskripsiHalaman2"
                value={tentangKamiData.deskripsiHalaman2}
                placeholder="Masukkan deskripsi sebagai pendukung judul yang Anda buat"
                required
                height="200px"
              />

              <FileInput
                label="Masukkan Gambar"
                name="gambarHalaman2"
                required
              />
            </div>

            {/* Pencapaian */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Pencapaian
              </h3>
              
              <TextArea
                label="Deskripsi Halaman Pencapaian"
                name="deskripsiPencapaian"
                value={tentangKamiData.deskripsiPencapaian}
                placeholder="Masukkan deskripsi pencapaian sebagai pendukung judul yang Anda buat"
                required
                rows={6}
              />
            </div>
          </form>
        </div>

        {/* Action Buttons Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              className=" bg-[#8B8B8B] text-white rounded-lg"
            >
              Kembali
            </Button>
            <Button
              type="button"
              className=" bg-[#AA494E] text-white rounded-lg"
            >
              Simpan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tentang;