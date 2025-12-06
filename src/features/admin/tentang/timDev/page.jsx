import React from 'react';
import { useNavigate } from 'react-router-dom';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import TextArea from '../../../../components/common/TextArea';
import TeamTable from './components/TeamTable';
import ActionButtons from '../components/ActionButtons';
import { CARD_STYLES } from '../constants/tentangConstants';
import { useTeamDevForm } from './hooks/useTeamDevForm';
import DeleteConfirmModal from '../../../../components/DeleteConfirmModal';

const Page = () => {
  const navigate = useNavigate();
  const breadcrumbItems = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Pengaturan Landing Page', path: '/admin/beranda' },
    { label: 'Tentang Kami', path: '/admin/tentang' }
  ];

  const { 
    loading, 
    errors,
    teamForm, 
    handleChange, 
    handleFile, 
    handleSubmitAll,   
    handleDeleteMember 
  } = useTeamDevForm();

  const submitAndBack = async () => {
    const ok = await handleSubmitAll();
    if (!ok) return;   
    navigate("/admin/tentang");
  };

  return (
    <div className="min-h-screen bg-[#F6F6F6] p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Section Tim Developer Tentang Kami
          </h1>
          <BreadCrumbs items={breadcrumbItems} />
        </div>

        <div className={`${CARD_STYLES.MAIN} p-8`}>
          <div className="mb-8">
            <h2 className="text-[15px] font-bold">Section Tim Developer MiJurnal</h2>
            <p className="text-gray-500 text-xs">
              Akan tampil di bagian tengah halaman tentang kami.
            </p>
            <hr className='border border-[#D9D9D9] my-6' />
          </div>

          <TextArea
            label="Deskripsi Singkat Halaman Tim"
            name="deskripsiSingkat"
            value={teamForm.deskripsiSingkat}
            onChange={(e) => handleChange("deskripsiSingkat", null, e.target.value)}
            placeholder="Masukkan deskripsi singkat sebagai pembuka tim develop"
            required
            rows={4}
            error={errors.deskripsiSingkat}
          />

          <TeamTable
            teamMembers={teamForm.members.map((m, idx) => ({
              ...m,
              foto: m.preview 
                || (typeof m.photo === "string" ? m.photo : null),
              error: errors.members[idx] ?? { position: null, photo: null },
            }))}
            onUpdateMember={(id, field, value) => {
              if (field === "photo") {
                handleFile(id, { target: { files: value ? [value] : [] } });
              } else {
                handleChange(id, field, value);
              }
            }}
            onDeleteMember={handleDeleteMember}
          />
        </div>

        <div className={`${CARD_STYLES.ACTION} mt-6`}>
          <ActionButtons
            onSave={submitAndBack}
            onCancel={() => navigate(-1)}
            loading={loading}
          />
        </div>
      </div>

      <DeleteConfirmModal />
    </div>
  );
};

export default Page;