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
export const saveAllFaqsWithCta = async (faqs) => {
  const results = [];

  for (const faq of faqs) {
    const payload = {
      question: faq.question.trim(),
      answer: faq.answer.trim(),
    };

    try {
      const response = await apiClient.post("/faqs", payload);
      results.push(response.data?.data);
    } catch (error) {
      throw error;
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
