import React from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import TextArea from '../../../../components/common/TextArea';
import TeamTable from './components/TeamTable';
import ActionButtons from '../components/ActionButtons';
import { CARD_STYLES } from '../constants/tentangConstants';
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
        <div className={`${CARD_STYLES.MAIN} p-8`}>
          <div className="mb-8">
            <h2 className="text-[15px] font-bold">
              Section Tim Developer MiJurnal
            </h2>
            <p className="text-gray-500 text-xs">
              Akan tampil di bagian tengah halaman tentang kami.
            </p>
            <hr className='border border-[#D9D9D9] my-6'/>
          </div>
            {/* Deskripsi Singkat */}
            <TextArea
              label="Deskripsi Singkat Halaman Tim"
              name="deskripsiSingkat"
              value={timDevData.deskripsiSingkat}
              placeholder="Masukkan deskripsi singkat sebagai pembuka tim develop"
              required
              rows={4}
            />

            <TeamTable 
              teamMembers={timDevData.teamMembers}
              onDeleteMember={(id) => console.log('Delete member:', id)}
              onUpdateMember={(id, field, value) => console.log('Update member:', id, field, value)}
            />
        </div>

        {/* Action Buttons Card */}
        <div className={`${CARD_STYLES.ACTION} mt-6`}>
          <ActionButtons />
        </div>
      </div>
    </div>
  );
};

export default Page;