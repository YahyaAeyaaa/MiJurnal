import apiClient from "../../../lib/axios";

export const fetchBannerBySlug = async ({ sectionId, slug }) => {
  if (!sectionId) {
    throw new Error("sectionId is required to fetch banner data");
  }

  if (!slug) {
    throw new Error("slug is required to fetch banner data");
  }

  try {
    const response = await apiClient.get(
      `/sections/${sectionId}/banners/slug/${slug}`
    );
    const payload = response.data || {};
    return payload.data || null;
  } catch (error) {
    console.error(
      `Failed to fetch banner for section ${sectionId} with slug ${slug}`,
      error
    );
    throw error;
  }
};


