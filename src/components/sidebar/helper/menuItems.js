import { Icon } from "@iconify/react";

const COMMON_SECTIONS = [
  { label: "Hero Section", path: "hero" },
  { label: "Feature Section", path: "feature" },
  { label: "Testimonial Section", path: "testimonial" },
  { label: "FAQ Section", path: "faq" },
];

const generateJournalChildren = (basePath) =>
  COMMON_SECTIONS.map((section) => ({
    label: section.label,
    to: `/admin/${basePath}/${section.path}`,
  }));

export const NAV_ITEMS = [
  {
    section: "Dashboard",
    items: [
      {
        label: "Dashboard",
        icon: "mingcute:classify-2-fill",
        to: "/admin/dashboard",
      },
    ],
  },
  {
    section: "Pengaturan Landing Page",
    items: [
      { label: "Beranda", icon: "material-symbols:home-rounded", to: "/admin/beranda" },
      {
        label: "Daftar Aplikasi",
        icon: "grommet-icons:apps-rounded",
        to: "/admin/aplikasi",
        children: [
          {
            label: "Jurnal Siswa",
            children: generateJournalChildren("jurnal-siswa"),
          },
          {
            label: "Jurnal Mengajar",
            children: generateJournalChildren("jurnal-mengajar"),
          },
        ],
      },
      {
        label: "Berita",
        icon: "heroicons:newspaper-solid",
        children: [
          {
            label: "Pengaturan Berita",
            to: "/admin/berita",
          },
          {
            label: "Ruang Berita",
            to: "/admin/ruang-berita",
          },
        ],
      },
      {
        label: "Tentang Kami",
        icon: "streamline:web-solid",
        to: "/admin/tentang",
      },
      {
        label: "Kontak",
        icon: "healthicons:contact-support",
        children: [
          {
            label: "Pengaturan Kontak",
            to: "/admin/pengaturan-kontak",
          },
          {
            label: "Kotak Masuk",
            to: "/admin/kontak/inbox",
          },
        ],
      },
    ],
  },
];
