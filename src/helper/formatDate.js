// helper/formatDate.js
// Format tanggal ke locale id-ID.
// Options:
// - empty: nilai fallback saat kosong/invalid (default: "-")
// - day: "numeric" | "2-digit" (default: "2-digit")
const formatDate = (dateString, { empty = "-", day = "2-digit" } = {}) => {
  if (!dateString) return empty;

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return empty;

  return date.toLocaleDateString("id-ID", {
    day,
    month: "long",
    year: "numeric",
  });
};

export default formatDate;