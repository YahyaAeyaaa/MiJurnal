// helper/Validate.js
export const validateForm = (formData, thumbnailFile) => {
    if (!formData.category_id) {
      return "Kategori berita wajib dipilih.";
    }
  
    if (!formData.title.trim()) {
      return "Judul berita wajib diisi.";
    }
  
    if (!Array.isArray(formData.tags) || formData.tags.length === 0) {
      return "Minimal satu hashtag harus ditambahkan.";
    }
  
    const cleanContent = formData.content.replace(/<[^>]*>/g, "").trim();
    if (!cleanContent) {
      return "Konten berita tidak boleh kosong.";
    }
  
    if (!thumbnailFile) {
      return "Thumbnail wajib diunggah.";
    }
  
    return null;
  };
  