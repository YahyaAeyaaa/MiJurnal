import { useCallback, useEffect, useState } from "react";
import { Toasts } from "../../../../utils/Toast";
import { fetchFaqs, createFaq, updateFaq, deleteFaq, saveAllFaqsWithCta } from "../service/faqService";

export default function useFaqs() {
  const [faqData, setFaqData] = useState([]);
  const [sectionData, setSectionData] = useState({
    title: "",
    cta_title: "",
    cta_description: "",
  });
  const [isLoadingFaq, setIsLoadingFaq] = useState(false);
  const [faqError, setFaqError] = useState(null);
  const [isSubmittingFaq, setIsSubmittingFaq] = useState(false);
  const [isDeletingFaq, setIsDeletingFaq] = useState(false);
  const [isUpdatingFaq, setIsUpdatingFaq] = useState(false);
  const [isSavingCta, setIsSavingCta] = useState(false);

  const loadFaqs = useCallback(async () => {
    try {
      setIsLoadingFaq(true);
      setFaqError(null);
      const faqs = await fetchFaqs();
      setFaqData(faqs);
      
      // Extract section data dari FAQ pertama (karena semua FAQ dalam satu section punya title dan CTA yang sama)
      if (faqs && faqs.length > 0) {
        const firstFaq = faqs[0];
        setSectionData({
          title: firstFaq.title || "",
          cta_title: firstFaq.cta_title || "",
          cta_description: firstFaq.cta_description || "",
        });
      } else {
        // Jika tidak ada FAQ, reset sectionData ke kosong
        setSectionData({ title: "", cta_title: "", cta_description: "" });
      }
    } catch (error) {
      console.error("Failed to fetch FAQs:", error);
      setFaqError(error.response?.data?.meta?.message || "Gagal memuat data FAQ.");
      setFaqData([]);
      setSectionData({ title: "", cta_title: "", cta_description: "" });
    } finally {
      setIsLoadingFaq(false);
    }
  }, []);

  useEffect(() => {
    loadFaqs();
  }, [loadFaqs]);

  // Tambah FAQ ke state lokal saja (tidak langsung ke API)
  // Data akan disimpan ke API saat user klik "Simpan"
  const addFaq = useCallback((newFaq) => {
    if (!newFaq.question || !newFaq.answer) {
      Toasts("error", 3000, "Gagal", "Pertanyaan dan jawaban wajib diisi.");
      return false;
    }

    // Validasi maksimal 5 FAQ
    if (faqData.length >= 5) {
      Toasts("error", 3000, "Gagal", "Maksimal 5 FAQ yang dapat ditambahkan.");
      return false;
    }

    // Generate ID temp untuk FAQ baru
    const tempId = `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Tambahkan FAQ baru ke state lokal dengan ID temp
    const newFaqItem = {
      id: tempId,
      question: newFaq.question.trim(),
      answer: newFaq.answer.trim(),
    };

    setFaqData((prev) => [...prev, newFaqItem]);
    Toasts("success", 3000, "Berhasil", "FAQ berhasil ditambahkan ke tabel. Klik 'Simpan' untuk menyimpan ke server.");
    
    return true;
  }, [faqData]);

  // Update FAQ langsung ke API (hanya question dan answer)
  const updateFaqById = useCallback(async (id, { question, answer }) => {
    // Skip update jika ID adalah temp (data yang belum disimpan)
    if (String(id).startsWith("temp-")) {
      // Update state lokal saja untuk FAQ temp
      setFaqData((prev) =>
        prev.map((item) => 
          item.id === id ? { ...item, question: question.trim(), answer: answer.trim() } : item
        )
      );
      return true;
    }

    if (!id) {
      Toasts("error", 3000, "Gagal", "ID FAQ tidak valid.");
      return false;
    }

    if (!question || !question.trim() || !answer || !answer.trim()) {
      Toasts("error", 3000, "Gagal", "Pertanyaan dan jawaban wajib diisi.");
      return false;
    }

    try {
      setIsUpdatingFaq(true);
      setFaqError(null);

      console.log("Mengupdate FAQ dengan ID:", id);
      await updateFaq(id, {
        question: question.trim(),
        answer: answer.trim(),
      });

      // Update state lokal setelah update berhasil
      setFaqData((prev) =>
        prev.map((item) => 
          item.id === id ? { ...item, question: question.trim(), answer: answer.trim() } : item
        )
      );

      Toasts("success", 3000, "Berhasil", "FAQ berhasil diupdate.");
      return true;
    } catch (error) {
      console.error("Failed to update FAQ:", error);
      const message = error.response?.data?.meta?.message || "Gagal mengupdate FAQ.";
      setFaqError(message);
      Toasts("error", 3000, "Gagal", message);
      return false;
    } finally {
      setIsUpdatingFaq(false);
    }
  }, []);

  // Update FAQ hanya update state lokal (untuk kompatibilitas)
  const updateFaqLocal = useCallback((id, payload) => {
    setFaqData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...payload } : item))
    );
    return true;
  }, []);

  // Delete FAQ via API
  const deleteFaqById = useCallback(async (id) => {
    if (!id) {
      console.warn("Delete FAQ: ID tidak valid", id);
      Toasts("error", 3000, "Gagal", "ID FAQ tidak valid.");
      return false;
    }

    // Skip delete jika ID adalah temp (data yang belum disimpan)
    if (String(id).startsWith("temp-")) {
      // Hapus dari state lokal saja
      setFaqData((prev) => prev.filter((item) => String(item.id) !== String(id)));
      Toasts("success", 3000, "Berhasil", "FAQ berhasil dihapus.");
      return true;
    }

    try {
      setIsDeletingFaq(true);
      setFaqError(null);
      
      console.log("Menghapus FAQ dengan ID:", id);
      await deleteFaq(id);
      
      // Update state lokal setelah delete berhasil
      setFaqData((prev) => prev.filter((item) => String(item.id) !== String(id)));
      
      Toasts("success", 3000, "Berhasil", "FAQ berhasil dihapus.");
      return true;
    } catch (error) {
      console.error("Failed to delete FAQ:", error);
      const message = error.response?.data?.meta?.message || "Gagal menghapus FAQ.";
      setFaqError(message);
      Toasts("error", 3000, "Gagal", message);
      return false;
    } finally {
      setIsDeletingFaq(false);
    }
  }, []);

  // Save semua data (FAQ + CTA) - backend hanya menerima satu FAQ per request
  const saveAllData = useCallback(
    async ({ title, cta_title, cta_description }) => {
      if (isSavingCta || isSubmittingFaq) return false;
      try {
        setIsSavingCta(true);
        setIsSubmittingFaq(true);
        setFaqError(null);

        // Validasi: pastikan ada FAQ yang akan disimpan
        if (!faqData || faqData.length === 0) {
          Toasts("error", 3000, "Gagal", "Minimal harus ada 1 FAQ untuk disimpan.");
          return false;
        }

        // Validasi: pastikan title diisi
        if (!title || !title.trim()) {
          Toasts("error", 3000, "Gagal", "Judul FAQ Section wajib diisi.");
          return false;
        }

        // Validasi: pastikan semua FAQ memiliki question dan answer yang valid
        const invalidFaqs = faqData.filter(
          (faq) => !faq.question || !faq.question.trim() || !faq.answer || !faq.answer.trim()
        );
        
        if (invalidFaqs.length > 0) {
          Toasts("error", 3000, "Gagal", "Semua FAQ harus memiliki pertanyaan dan jawaban yang valid.");
          return false;
        }

        // Pisahkan FAQ baru (temp) dan FAQ yang sudah ada (dengan ID real)
        const newFaqs = faqData.filter((faq) => String(faq.id).startsWith("temp-"));
        const existingFaqs = faqData.filter((faq) => !String(faq.id).startsWith("temp-"));

        // Prepare FAQ baru untuk dibuat
        const faqsToCreate = newFaqs.map((faq) => ({
          question: faq.question.trim(),
          answer: faq.answer.trim(),
        }));

        // Debug: log data yang akan dikirim
        console.log("FAQ baru yang akan dibuat:", faqsToCreate);
        console.log("FAQ yang sudah ada (tidak perlu diupdate lagi):", existingFaqs.length);
        console.log("Title:", title);
        console.log("CTA:", { cta_title, cta_description });

        // Save semua FAQ baru + CTA (mengirim multiple requests, satu per FAQ)
        // Ini akan membuat FAQ baru dan mengupdate CTA
        // FAQ yang sudah ada tidak perlu diupdate lagi karena sudah diupdate langsung saat user klik update di table
        let firstFaqIdToDelete = null;
        
        if (faqsToCreate.length > 0) {
          // Ada FAQ baru, buat semua FAQ baru dengan CTA
          await saveAllFaqsWithCta(faqsToCreate, {
            title: title.trim(),
            cta_title: cta_title || "",
            cta_description: cta_description || "",
          });
        } else if (existingFaqs.length > 0) {
          // Tidak ada FAQ baru, tapi perlu update CTA
          // Karena backend memerlukan FAQ untuk update CTA, kita buat FAQ baru sementara
          // dengan data FAQ pertama, lalu hapus FAQ lama yang pertama setelah itu
          await saveAllFaqsWithCta(
            [
              {
                question: existingFaqs[0].question.trim(),
                answer: existingFaqs[0].answer.trim(),
              },
            ],
            {
              title: title.trim(),
              cta_title: cta_title || "",
              cta_description: cta_description || "",
            }
          );
          // Simpan ID FAQ pertama untuk dihapus nanti (setelah reload)
          firstFaqIdToDelete = existingFaqs[0].id;
        }
        
        // Reload data dari server untuk mendapatkan data terbaru
        await loadFaqs();
        
        // Jika kita membuat FAQ baru untuk update CTA, hapus FAQ lama yang pertama
        // (karena sekarang sudah ada duplikat)
        if (firstFaqIdToDelete && faqsToCreate.length === 0) {
          try {
            await deleteFaq(firstFaqIdToDelete);
            // Reload lagi setelah delete
            await loadFaqs();
          } catch (error) {
            console.error(`Failed to delete duplicate FAQ ${firstFaqIdToDelete}:`, error);
            // Tidak perlu throw error, karena data sudah tersimpan
          }
        }

        Toasts("success", 3000, "Berhasil", "Semua data berhasil disimpan.");
        
        return true;
      } catch (error) {
        console.error("Failed to save data:", error);
        // Tampilkan detail error dari response jika ada
        let message = "Gagal menyimpan data.";
        if (error.response?.data) {
          // Jika ada validation errors (422), tampilkan detail
          if (error.response.data.errors) {
            const errorMessages = Object.values(error.response.data.errors)
              .flat()
              .join(", ");
            message = errorMessages || error.response.data.meta?.message || message;
          } else {
            message = error.response.data.meta?.message || message;
          }
        }
        setFaqError(message);
        Toasts("error", 3000, "Gagal", message);
        return false;
      } finally {
        setIsSavingCta(false);
        setIsSubmittingFaq(false);
      }
    },
    [faqData, isSavingCta, isSubmittingFaq, loadFaqs]
  );

  return {
    faqData,
    setFaqData,
    sectionData,
    isLoadingFaq,
    faqError,
    setFaqError,
    isSubmittingFaq,
    isSavingCta,
    isDeletingFaq,
    isUpdatingFaq,
    addFaq,
    updateFaqLocal,
    updateFaqById,
    deleteFaqById,
    saveAllData,
    refetchFaqs: loadFaqs,
  };
}

