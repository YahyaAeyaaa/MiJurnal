import apiClient from "../../../../lib/axios";
import { SECTION_IDS } from "../../../../constants/sections";

const SECTION_ID = SECTION_IDS.FAQ;

const buildParams = (applicationId) =>
  applicationId ? { application_id: applicationId } : undefined;

export const fetchFaqs = async (applicationId) => {
  const response = await apiClient.get(
    `/sections/${SECTION_ID}/faqs`,
    { params: buildParams(applicationId) }
  );
  return response.data?.data ?? [];
};

export const getFaqById = async (id, applicationId) => {
  if (!id) {
    throw new Error("FAQ ID is required");
  }

  const response = await apiClient.get(
    `/sections/${SECTION_ID}/faqs/${id}`,
    { params: buildParams(applicationId) }
  );
  return response.data?.data;
};

export const createFaq = async (
  {
    title,
    question,
    answer,
    cta_title,
    cta_description,
    application_id,
  },
  applicationId
) => {
  const payload = {
    title,
    question,
    answer,
    cta_title,
    cta_description,
    application_id: application_id || applicationId,
  };

  const response = await apiClient.post(
    `/sections/${SECTION_ID}/faqs`,
    payload
  );

  return response.data?.data;
};

export const updateFaq = async (
  id,
  {
    title,
    question,
    answer,
    cta_title,
    cta_description,
    application_id,
  },
  applicationId
) => {
  if (!id) {
    throw new Error("FAQ ID is required for update");
  }

  const payload = {
    title,
    question,
    answer,
    cta_title,
    cta_description,
    application_id: application_id || applicationId,
  };

  const response = await apiClient.put(
    `/sections/${SECTION_ID}/faqs/${id}`,
    payload
  );

  return response.data?.data;
};

export const deleteFaq = async (id, applicationId) => {
  if (!id) {
    throw new Error("FAQ ID is required for deletion");
  }

  try {
    const response = await apiClient.delete(
      `/sections/${SECTION_ID}/faqs/${id}`,
      { params: buildParams(applicationId) }
    );
    return response.data?.data;
  } catch (error) {
    const shouldRetryWithForm =
      error.response?.status === 400 || error.response?.status === 405;

    if (!shouldRetryWithForm) {
      throw error;
    }

    const formData = new FormData();
    formData.append("_method", "delete");
    if (applicationId) {
      formData.append("application_id", applicationId);
    }

    const fallbackResponse = await apiClient.post(
      `/sections/${SECTION_ID}/faqs/${id}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        params: buildParams(applicationId),
      }
    );

    return fallbackResponse.data?.data;
  }
};

export default {
  fetchFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
};