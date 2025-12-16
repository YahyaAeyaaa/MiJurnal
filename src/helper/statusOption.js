export const sortOptions = [
  { value: "desc", label: "Terbaru" },   
  { value: "asc", label: "Terlama" }     
];

export const statusOptions = [
  { value: "1", label: "Sudah dibaca" },
  { value: "0", label: "Belum dibaca" }
];

// Global attendance status options for filters
export const attendanceStatusOptions = [
  { value: "Izin", label: "Izin" },
  { value: "Sakit", label: "Sakit" },
  { value: "Hadir", label: "Hadir" },
  { value: "Alpha", label: "Alpha" },
];

export const absenceOptions = [
  { value: "", label: "Semua Status" },
  { value: "presence", label: "Hadir" },
  { value: "alpha", label: "Alpha" },
  { value: "permit", label: "Izin" },
  { value: "sick", label: "Sakit" },
];

export const STATUS_MAP = {
  sick: "Sakit",
  permit: "Izin",
  alpha: "Alpha",
  present: "Hadir",
};

