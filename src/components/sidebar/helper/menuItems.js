import { IoGrid } from "react-icons/io5";
import { HiNewspaper } from "react-icons/hi2";
import { FaMap } from "react-icons/fa";

export const NAV_ITEMS = [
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
        { label: "Beranda", icon: FaMap, to: "/beranda" },
        { label: "Daftar Aplikasi", icon: FaMap, to: "/aplikasi" },
        { label: "Ruang Berita", icon: FaMap, to: "/landing-berita" },
        { label: "Tentang Kami", icon: FaMap, to: "/tentang" },
        { label: "Kontak", icon: FaMap, to: "/kontak" },
      ],
    },
  ];