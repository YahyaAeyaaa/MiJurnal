import PremiumCard from "../components/PremiumCard";

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center py-15 gap-3">

      <h1 className="text-[40px] font-bold text-[#464646]">
        Siap Meningkatkan Efisiensi Bersama Kami?
      </h1>
      <p className="text-[#464646] text-center max-w-2xl">
        Tak perlu repot urus pencatatan. Serahkan pada MiJurnal untuk mengelola jurnal guru, siswa, dan fitur jurnal lainnya yang segera tersedia.
      </p>

      {/* GRID CARD */}
      <div className="grid grid-cols-2 gap-6">
        
        {/* PAKET GRATIS */}
        <PremiumCard
  title="Paket Gratis"
  subtitle="Default paket untuk pengguna MiJurnal"
  price="Rp 0."
  isFree={true}
  featuresLeft={[
    "Guru Terbatas",
    "Kelas Terbatas",
    "Hingga 36 Siswa Per Kelas",
    "Unduh Jurnal Terbatas",
  ]}
  featuresRight={[
    "Unduh Nilai Terbatas",
    "Berisi Iklan",
  ]}
  buttonText="Paket Anda Saat Ini"
/>

<PremiumCard
  title="Paket 3 Bulan"
  subtitle="Untuk pengguna setia MiJurnal"
  period="/bulan"
  isFree={false}
  price="Rp.300.000"
  featuresLeft={[
    "Guru Tanpa Batas",
    "Kelas Tanpa Batas",
    "Siswa Tanpa Batas",
    "Unduh Jurnal Sepuasnya",
  ]}
  featuresRight={[
    "Unduh Nilai Sepuasnya",
    "Tanpa Iklan",
  ]}
  buttonText="Berlangganan Sekarang"
/>


        {/* 3 BULAN */}
        <PremiumCard
          title="Paket 3 Bulan"
          subtitle="Untuk pengguna setia MiJurnal"
          period="/bulan"
          isFree={false}
          price="Rp.300.000"
          featuresLeft={[
            "Guru Tanpa Batas",
            "Kelas Tanpa Batas",
            "Siswa Tanpa Batas",
            "Unduh Jurnal Sepuasnya",
          ]}
          featuresRight={[
            "Unduh Nilai Sepuasnya",
            "Tanpa Iklan",
          ]}
          buttonText="Berlangganan Sekarang"
        />

        {/* 1 TAHUN */}
        <PremiumCard
          title="Paket 1 Tahun"
          subtitle="Untuk pengguna setia MiJurnal"
          period="/bulan"
          isFree={false}
          price="Rp.1.800.000"
          featuresLeft={[
            "Guru Tanpa Batas",
            "Kelas Tanpa Batas",
            "Siswa Tanpa Batas",
            "Unduh Jurnal Sepuasnya",
          ]}
          featuresRight={[
            "Unduh Nilai Sepuasnya",
            "Tanpa Iklan",
          ]}
          buttonText="Berlangganan Sekarang"
        />
      </div>
    </div>
  );
}