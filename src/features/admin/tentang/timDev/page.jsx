import React from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import InputField from '../../../../components/common/InputField';
import TextArea from '../../../../components/common/TextArea';
import Button from '../../../../components/common/Button';
import { Trash2, Plus } from 'lucide-react';
import { timDevData } from './data/timDevData';

const Page = () => {
  const breadcrumbItems = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Pengaturan Landing Page', path: '/admin/beranda' },
    { label: 'Tentang Kami', path: '/admin/tentang' }
  ];

  return (
    <div className="min-h-screen bg-[#F6F6F6] p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Section Tim Developer Tentang Kami
          </h1>
          <BreadCrumbs items={breadcrumbItems} />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Section Tim Developer MiJurnal
            </h2>
            <p className="text-gray-600 text-sm">
              Akan tampil di bagian tengah halaman tentang kami.
            </p>
          </div>

          <form className="space-y-8">
            {/* Deskripsi Singkat */}
            <TextArea
              label="Deskripsi Singkat Halaman Tim"
              name="deskripsiSingkat"
              value={timDevData.deskripsiSingkat}
              placeholder="Masukkan deskripsi singkat sebagai pembuka tim develop"
              required
              rows={4}
            />

            {/* Team Members Table */}
            <div>
              {/* Table Header */}
              <div className="bg-[#AA494E] text-white rounded-t-lg">
                <div className="grid grid-cols-12 gap-4 p-4">
                  <div className="col-span-3 font-medium">Foto</div>
                  <div className="col-span-7 font-medium">Jabatan / Tugas</div>
                  <div className="col-span-2 font-medium text-center">Aksi</div>
                </div>
              </div>

              {/* Team Members */}
              <div className="border border-gray-200 rounded-b-lg overflow-hidden">
                {timDevData.teamMembers.map((member, index) => (
                  <div key={member.id} className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 last:border-b-0">
                    {/* Foto */}
                    <div className="col-span-3">
                      <div className="relative w-16 h-16 mx-auto">
                        <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-gray-300 flex items-center justify-center overflow-hidden">
                          {member.foto ? (
                            <img 
                              src={member.foto} 
                              alt="Profile" 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-gray-400 text-xs text-center">
                              Foto
                            </div>
                          )}
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        {member.foto && (
                          <button
                            type="button"
                            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Jabatan */}
                    <div className="col-span-7 mt-4">
                      <InputField
                        name={`jabatan-${member.id}`}
                        value={member.jabatan}
                        placeholder="Masukkan jabatan/tugas"
                        className="mb-0"
                      />
                    </div>

                    {/* Aksi */}
                    <div className="col-span-2 flex justify-center">
                      <button
                        type="button"
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Action Buttons Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white"
            >
              Kembali
            </Button>
            <Button
              type="button"
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white"
            >
              Simpan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;