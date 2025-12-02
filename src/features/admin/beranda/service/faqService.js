import apiClient from "../../../../lib/axios";
import { SECTION_IDS } from "../../../../constants/sections";

const SECTION_ID = SECTION_IDS.FAQ;

export const fetchFaqs = async () => {
  const response = await apiClient.get("/faqs");
  return response.data?.data ?? [];
};

export const getFaqById = async (id) => {
  if (!id) {
    throw new Error("FAQ ID is required");
  }

  const formData = new FormData();
  formData.append("section_id", SECTION_ID);
  formData.append("question", "");
  formData.append("answer", "");

  const response = await apiClient.post(`/faqs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data?.data;
};

export const  createFaq = async ({ 
  title, 
  question, 
  answer, 
  cta_title, 
  cta_description 
}) => {
  const formData = new FormData();
  formData.append("section_id", SECTION_ID);
  
  if (title) formData.append("title", title);
  if (question) formData.append("question", question);
  if (answer) formData.append("answer", answer);
  if (cta_title) formData.append("cta_title", cta_title);
  if (cta_description) formData.append("cta_description", cta_description);

  const response = await apiClient.post("/faqs", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data?.data;
};

export const updateFaq = async (id, { 
  title, 
  question, 
  answer, 
  cta_title, 
  cta_description 
}) => {
  if (!id) {
    throw new Error("FAQ ID is required for update");
  }

  const formData = new FormData();
  formData.append("_method", "put");
  formData.append("section_id", SECTION_ID);
  
  if (title) formData.append("title", title);
  if (question) formData.append("question", question);
  if (answer) formData.append("answer", answer);
  if (cta_title) formData.append("cta_title", cta_title);
  if (cta_description) formData.append("cta_description", cta_description);

  const response = await apiClient.post(`/faqs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data?.data;
};

export const deleteFaq = async (id) => {
  if (!id) {
    throw new Error("FAQ ID is required for deletion");
  }

  try {
    const response = await apiClient.delete(`/faqs/${id}`);
    return response.data?.data;
  } catch (error) {
    const shouldRetryWithForm =
      error.response?.status === 400 || error.response?.status === 405;

    if (!shouldRetryWithForm) {
      throw error;
    }

    const formData = new FormData();
    formData.append("_method", "delete");

    const fallbackResponse = await apiClient.post(`/faqs/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return fallbackResponse.data?.data;
  }
};

// Save semua FAQ + CTA - backend hanya menerima satu FAQ per request
// Jadi kita perlu mengirim multiple requests, satu per FAQ
// title, cta_title, cta_description hanya dikirim jika belum ada (untuk create pertama kali)
export const saveAllFaqsWithCta = async (faqs, { title, cta_title, cta_description, shouldIncludeTitleAndCta = false } = {}) => {
  const results = [];

  for (let i = 0; i < faqs.length; i++) {
    const faq = faqs[i];
    const isFirstFaq = i === 0;

    // FAQ pertama kirim semua field (title dan CTA) hanya jika shouldIncludeTitleAndCta = true
    // FAQ berikutnya hanya question dan answer
    const payload = {
      question: faq.question.trim(),
      answer: faq.answer.trim(),
    };

    if (isFirstFaq && shouldIncludeTitleAndCta) {
      if (title) payload.title = title.trim();
      if (cta_title) payload.cta_title = cta_title.trim();
      if (cta_description) payload.cta_description = cta_description.trim();
    }

    try {
      const response = await createFaq(payload);
      results.push(response);
    } catch (error) {
      throw error;
    }
  }

  return results;
};

export default {
  fetchFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
  saveAllFaqsWithCta,
};
