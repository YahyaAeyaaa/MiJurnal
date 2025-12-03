import apiClient from "../../../../lib/axios";

/**
 * Fetch dashboard data from API
 * @returns {Promise<Object>} Dashboard data
 */
export const getDashboardData = async () => {
  try {
    const response = await apiClient.get("/dashboard-admin");
    return response.data;
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
};

export default {
  getDashboardData,
};

