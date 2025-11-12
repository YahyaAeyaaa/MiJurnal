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
<<<<<<< HEAD
    {
      section: "Dashboard",
      items: [
        { label: "Dashboard", icon: IoGrid, to: "/admin/dashboard" },
      ],
    },
    {
      section: "Berita",
      items: [
        { label: "Ruang Berita", icon:  HiNewspaper, to: "/admin/berita" },
      ],
    },
    {
      section: "Pengaturan Landing Page",
      items: [
        { label: "Beranda", icon: FaMap, to: "/admin/beranda" },
        { label: "Daftar Aplikasi", icon: FaMap, to: "/admin/aplikasi" },
        { label: "Ruang Berita", icon: FaMap, to: "/admin/ruang-berita" },
        { label: "Tentang Kami", icon: FaMap, to: "/admin/tentang" },
        { label: "Kontak", icon: FaMap, to: "/admin/kontak" },
      ],
    },
  ];
=======
  {
    section: "Dashboard",
    items: [
      { label: "Dashboard", icon: "mingcute:classify-2-fill", to: "/admin/dashboard" },
    ],
  },
  {
    section: "Berita",
    items: [
      { label: "Ruang Berita", icon: "heroicons:newspaper-solid", to: "/admin/berita" },
    ],
  },
  {
    section: "Pengaturan Landing Page",
    items: [
      { label: "Beranda", icon: "material-symbols:home-rounded", to: "/admin/beranda" },
      {
        label: "Daftar Aplikasi",
        icon: "grommet-icons:apps-rounded",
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
      { label: "Ruang Berita", icon: "heroicons:newspaper-solid", to: "/admin/ruang-berita" },
      { label: "Tentang Kami", icon: "streamline:web-solid", to: "/admin/tentang" },
      { label: "Kontak", icon: "healthicons:contact-support", to: "/admin/kontak" },
    ],
  },
];
>>>>>>> main
