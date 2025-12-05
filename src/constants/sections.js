export const SECTION_IDS = {
  LANDING_PAGE: "a0693a70-bff2-44eb-94de-0dd6e8f970b5",
  JURNAL_MENGAJAR: "a06e1872-e2af-429f-90d8-974c79a967bf",
  JURNAL_SISWA: "a06e65ec-d6b0-4945-bca4-943b4ab489b3",
  APPLICATION_HERO_SECTION: "a0706c49-e559-4c5b-871d-13496a3dc280",
  TENTANG_KAMI: "a070a8ba-69e3-4dc9-bf41-4091fc7e27ee",
  BERITA: "a07b329a-b579-4254-812d-6dfd7d43f644",
  FAQ: "a07c1027-4204-4d76-ba59-3aba3be74659",
};

// Banner IDs untuk satu halaman khusus
// Bisa dioverride via env: VITE_BANNER_ID_LIST_APPS
const LIST_APPS_BANNER_ENV = import.meta.env?.VITE_BANNER_ID_LIST_APPS?.trim();
export const BANNER_IDS = {
  LIST_APPS: LIST_APPS_BANNER_ENV || "a0839a9a-9970-4b5b-bf2e-a08787ef6c8f", // default jika env tidak ada
};