import { useCallback, useEffect, useState } from "react";
import { Toasts } from "../../../../utils/Toast";
import {
  fetchFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
  saveAllFaqsWithCta,
} from "../service/faqService";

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

      // Extract section data dari FAQ yang punya title/cta (karena semua FAQ dalam satu section punya title dan CTA yang sama)
      // Cari FAQ yang punya title/cta, jika tidak ada ambil dari FAQ pertama
      if (faqs && faqs.length > 0) {
        const faqWithTitleOrCta = faqs.find(
          (faq) => faq.title || faq.cta_title || faq.cta_description
        ) || faqs[0];
        
        setSectionData({
          title: faqWithTitleOrCta.title || "",
          cta_title: faqWithTitleOrCta.cta_title || "",
          cta_description: faqWithTitleOrCta.cta_description || "",
        });
      } else {
        // Jika tidak ada FAQ, reset sectionData ke kosong
        setSectionData({ title: "", cta_title: "", cta_description: "" });
      }
    } catch (error) {
      console.error("Failed to fetch FAQs:", error);
      setFaqError(
        error.response?.data?.meta?.message || "Gagal memuat data FAQ."
      );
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
  const addFaq = useCallback(
    (newFaq) => {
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
      const tempId = `temp-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;

      // Tambahkan FAQ baru ke state lokal dengan ID temp
      const newFaqItem = {
        id: tempId,
        question: newFaq.question.trim(),
        answer: newFaq.answer.trim(),
      };

      setFaqData((prev) => [...prev, newFaqItem]);

      Toasts(
        "success",
        3000,
        "Berhasil",
        "FAQ berhasil ditambahkan ke tabel. Klik 'Simpan' untuk menyimpan ke server."
      );

      return true;
    },
    [faqData]
  );

  // Update FAQ langsung ke API (semua field termasuk title dan CTA)
  const updateFaqById = useCallback(async (id, { 
    title, 
    question, 
    answer, 
    cta_title, 
    cta_description 
  }) => {
    // Skip update jika ID adalah temp (data yang belum disimpan)
    if (String(id).startsWith("temp-")) {
      setFaqData((prev) =>
        prev.map((item) =>
          item.id === id
            ? { 
                ...item, 
                question: question?.trim() || item.question, 
                answer: answer?.trim() || item.answer 
              }
            : item
        )
      );
      return true;
    }

    if (!id) {
      Toasts("error", 3000, "Gagal", "ID FAQ tidak valid.");
      return false;
    }

    if (!question?.trim() || !answer?.trim()) {
      Toasts("error", 3000, "Gagal", "Pertanyaan dan jawaban wajib diisi.");
      return false;
    }

    try {
      setIsUpdatingFaq(true);
      setFaqError(null);

      console.log("Mengupdate FAQ dengan ID:", id);

      const updatedFaq = await updateFaq(id, {
        title: title?.trim(),
        question: question.trim(),
        answer: answer.trim(),
        cta_title: cta_title?.trim(),
        cta_description: cta_description?.trim(),
      });

      // Update state lokal setelah update berhasil
      setFaqData((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...updatedFaq } : item
        )
      );

      // Update sectionData jika title atau CTA berubah
      if (title || cta_title || cta_description) {
        setSectionData((prev) => ({
          ...prev,
          title: title?.trim() || prev.title,
          cta_title: cta_title?.trim() || prev.cta_title,
          cta_description: cta_description?.trim() || prev.cta_description,
        }));
      }

      Toasts("success", 3000, "Berhasil", "FAQ berhasil diupdate.");
      return true;
    } catch (error) {
      console.error("Failed to update FAQ:", error);
      const message =
        error.response?.data?.meta?.message || "Gagal mengupdate FAQ.";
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
      const message =
        error.response?.data?.meta?.message || "Gagal menghapus FAQ.";
      setFaqError(message);
      Toasts("error", 3000, "Gagal", message);
      return false;
    } finally {
      setIsDeletingFaq(false);
    }
  }, []);

  // Save semua data (FAQ + CTA)
  // Backend hanya menerima satu FAQ per request
  const saveAllData = useCallback(
    async ({ title, cta_title, cta_description }) => {
      if (isSavingCta || isSubmittingFaq) return false;

      try {
        setIsSavingCta(true);
        setIsSubmittingFaq(true);
        setFaqError(null);

        // Validasi: minimal harus ada 1 FAQ
        if (!faqData || faqData.length === 0) {
          Toasts("error", 3000, "Gagal", "Minimal harus ada 1 FAQ untuk disimpan.");
          return false;
        }

        // Validasi: title wajib
        if (!title?.trim()) {
          Toasts("error", 3000, "Gagal", "Judul FAQ Section wajib diisi.");
          return false;
        }

        // Validasi: semua FAQ harus valid
        const invalidFaqs = faqData.filter(
          (faq) =>
            !faq.question?.trim() || !faq.answer?.trim()
        );

        if (invalidFaqs.length > 0) {
          Toasts(
            "error",
            3000,
            "Gagal",
            "Semua FAQ harus memiliki pertanyaan dan jawaban yang valid."
          );
          return false;
        }

        // Pisahkan FAQ baru dan lama
        const newFaqs = faqData.filter((faq) =>
          String(faq.id).startsWith("temp-")
        );
        const existingFaqs = faqData.filter(
          (faq) => !String(faq.id).startsWith("temp-")
        );

        // Cek apakah title/cta sudah ada (dari FAQ yang sudah ada atau dari sectionData)
        const hasExistingTitleOrCta = existingFaqs.some(
          (faq) => faq.title || faq.cta_title || faq.cta_description
        ) || (sectionData.title || sectionData.cta_title || sectionData.cta_description);

        // Jika ada FAQ yang sudah ada, update FAQ pertama dengan title dan CTA (jika ada perubahan)
        if (existingFaqs.length > 0) {
          const firstFaq = existingFaqs[0];
          await updateFaq(firstFaq.id, {
            title: title.trim(),
            question: firstFaq.question.trim(),
            answer: firstFaq.answer.trim(),
            cta_title: cta_title?.trim() || "",
            cta_description: cta_description?.trim() || "",
          });
        }

        // Create FAQ baru
        if (newFaqs.length > 0) {
          // Jika belum ada title/cta sama sekali DAN tidak ada FAQ yang sudah ada,
          // atau jika title/cta ada di sectionData tapi tidak ada FAQ yang sudah ada,
          // kirim title dan CTA pada FAQ pertama yang baru dibuat
          // Jika sudah ada FAQ yang sudah ada, hanya kirim question dan answer (title/cta sudah di-update di atas)
          const shouldIncludeTitleAndCta = existingFaqs.length === 0;
          
          const createdFaqs = await saveAllFaqsWithCta(
            newFaqs.map((faq) => ({
              question: faq.question.trim(),
              answer: faq.answer.trim(),
            })),
            shouldIncludeTitleAndCta ? {
              title: title.trim(),
              cta_title: cta_title?.trim() || "",
              cta_description: cta_description?.trim() || "",
              shouldIncludeTitleAndCta: true,
            } : { shouldIncludeTitleAndCta: false }
          );
        }

        // Reload data
        await loadFaqs();

        Toasts("success", 3000, "Berhasil", "Semua data berhasil disimpan.");
        return true;
      } catch (error) {
        console.error("Failed to save data:", error);

        let message = "Gagal menyimpan data.";

        if (error.response?.data) {
          if (error.response.data.errors) {
            const errorMessages = Object.values(error.response.data.errors)
              .flat()
              .join(", ");
            message =
              errorMessages ||
              error.response.data.meta?.message ||
              message;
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
