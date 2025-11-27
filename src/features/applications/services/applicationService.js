import apiClient from "../../../lib/axios";
import { SECTION_IDS } from "../../../constants/sections";

const SECTION_ID = SECTION_IDS.APPLICATION_HERO_SECTION;

/**
 * Fetch daftar aplikasi dari section
 * Endpoint: /sections/{sectionId}/applications
 */
export const fetchApplications = async () => {
  try {
    const response = await apiClient.get(`/sections/${SECTION_ID}/applications`);
    const payload = response.data || {};

    return {
      applications: payload.data || [],
      meta: payload.meta,
      pagination: payload.meta?.pagination || null,
    };
  } catch (error) {
    console.error("Error fetching applications:", error);
    throw error;
  }
};

