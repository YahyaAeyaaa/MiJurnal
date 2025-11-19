import apiClient from "../../../../lib/axios";

export const fetchFaqs = async () => {
  const response = await apiClient.get("/faqs");
  return response.data?.data ?? [];
};

export const createFaq = async ({ question, answer }) => {
  const payload = { question, answer };
  const response = await apiClient.post("/faqs", payload);
  return response.data?.data;
};

export const updateFaq = async (id, { question, answer }) => {
  if (!id) {
    throw new Error("FAQ ID is required for update");
  }
  const formData = new FormData();
  formData.append("_method", "put");
  formData.append("question", question);
  formData.append("answer", answer);

  const response = await apiClient.post(`/faqs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data?.data;
};

export const deleteFaq = async (id) => {
  if (!id) {
    throw new Error("FAQ ID is required for deletion");
  }
  const response = await apiClient.delete(`/faqs/${id}`);
  return response.data?.data;
};

// Save semua FAQ + CTA - backend hanya menerima satu FAQ per request
// Jadi kita perlu mengirim multiple requests, satu per FAQ
export const saveAllFaqsWithCta = async (faqs, { title, cta_title, cta_description }) => {
  const results = [];
  
  // Kirim setiap FAQ secara terpisah dengan format yang benar
  for (const faq of faqs) {
    if (!faq.question || !faq.answer) {
      console.warn("Skipping FAQ dengan question atau answer kosong:", faq);
      continue;
    }

    const formData = new FormData();
    formData.append("title", title || "");
    formData.append("question", faq.question);
    formData.append("answer", faq.answer);
    formData.append("cta_title", cta_title || "");
    formData.append("cta_description", cta_description || "");

    // Debug: log data yang akan dikirim
    console.log("Mengirim FAQ:", {
      title,
      question: faq.question,
      answer: faq.answer,
      cta_title,
      cta_description,
    });

    try {
      const response = await apiClient.post("/faqs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      results.push(response.data?.data);
    } catch (error) {
      console.error("Error saat menyimpan FAQ:", error);
      throw error; // Re-throw agar bisa ditangani di hook
    }
  }

  return results;
};

export default {
  fetchFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
  saveAllFaqsWithCta,
};

