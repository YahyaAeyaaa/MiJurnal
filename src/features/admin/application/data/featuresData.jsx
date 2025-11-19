import { BookOpen, Users, Calendar, ClipboardCheck, FileText, BarChart, Bell } from 'lucide-react';

// Data dummy untuk fitur aplikasi Jurnal Siswa
export const featuresDataSiswa = [
    {
        id: 1,
        image: "/images/phone1.png",
        appIcon: <Users />,
        appName: "Daftar Kelas",
        featureDescription: "Fitur Daftar Kelas pada Jurnal Siswa memudahkan setiap siswa melihat kelas yang diikuti, mencatat aktivitas belajar, serta melacak tugas dan materi dengan lebih teratur."
    },
    {
        id: 2,
        image: "/images/phone1.png",
        appIcon: <BookOpen />,
        appName: "Daftar Mapel",
        featureDescription: "Fitur Daftar Mapel pada Jurnal Siswa membantu siswa mengelola mata pelajaran yang diikuti dalam satu halaman yang rapi dan jelas."
    },
    {
        id: 3,
        image: "/images/phone2.png",
        appIcon: <Bell />,
        appName: "Pengingat",
        featureDescription: "Fitur Pengingat pada Jurnal Siswa membantu siswa mengatur jadwal belajar, deadline tugas, serta aktivitas penting agar tidak ada yang terlewat."
    },
    {
        id: 4,
        image: "/images/phone3.png",
        appIcon: <FileText />,
        appName: "Kelompok & Jurnal",
        featureDescription: "Fitur Jurnal dan Kelompok pada Jurnal Siswa membantu mencatat aktivitas belajar, memantau tugas, serta menyusun catatan pribadi secara teratur."
    },
    {
        id: 5,
        image: "/images/phone4.png",
        appIcon: <BarChart />,
        appName: "Statistik Belajar",
        featureDescription: "Fitur Statistik Belajar pada Jurnal Siswa memberikan insight mendalam tentang pola belajar, waktu yang dihabiskan untuk setiap mata pelajaran, serta progress pencapaian akademik."
    }
];

// Data dummy untuk fitur aplikasi Jurnal Mengajar
export const featuresDataMengajar = [
    {
        id: 1,
        image: "/images/phone1.png",
        appIcon: <Users />,
        appName: "Kelola Kelas",
        featureDescription: "Fitur Kelola Kelas pada Jurnal Mengajar memudahkan guru mengatur daftar siswa, jadwal pembelajaran, serta materi yang akan diajarkan dalam setiap sesi."
    },
    {
        id: 2,
        image: "/images/phone1.png",
        appIcon: <Calendar />,
        appName: "Rencana Pembelajaran",
        featureDescription: "Fitur Rencana Pembelajaran pada Jurnal Mengajar membantu guru menyusun RPP (Rencana Pelaksanaan Pembelajaran), mencatat tujuan pembelajaran, serta mengatur strategi mengajar yang akan diterapkan."
    },
    {
        id: 3,
        image: "/images/phone2.png",
        appIcon: <ClipboardCheck />,
        appName: "Evaluasi Siswa",
        featureDescription: "Fitur Evaluasi Siswa pada Jurnal Mengajar memungkinkan guru mencatat penilaian harian, mengevaluasi perkembangan belajar siswa, serta memberikan feedback yang konstruktif."
    },
    {
        id: 4,
        image: "/images/phone3.png",
        appIcon: <FileText />,
        appName: "Catatan Mengajar",
        featureDescription: "Fitur Catatan Mengajar pada Jurnal Mengajar membantu guru merekam pengalaman mengajar, mencatat tantangan yang dihadapi, serta merefleksikan proses pembelajaran."
    }
];

// Helper function untuk mendapatkan data berdasarkan aplikasi
export const getFeaturesData = (appType) => {
    if (appType === 'jurnal-siswa') {
        return featuresDataSiswa;
    } else if (appType === 'jurnal-mengajar') {
        return featuresDataMengajar;
    }
    return [];
};

// Untuk backward compatibility
export const featuresData = featuresDataMengajar;
