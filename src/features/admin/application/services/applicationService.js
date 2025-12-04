import apiClient from '../../../../lib/axios';
import { SECTION_IDS } from '../../../../constants/sections';

export const fetchApplications = async (params = {}) => {
  try {
    const response = await apiClient.get('/applications', { params });
    const payload = response.data || {};

    const rawData = Array.isArray(payload.data) ? payload.data : [];
    const applications = rawData.map(transformApplicationData);

    const paginationMeta = payload.meta?.pagination;
    const pagination = paginationMeta
      ? {
          path: paginationMeta.path,
          perPage: paginationMeta.per_page,
          currentPage: paginationMeta.current_page,
          total: paginationMeta.total,
          lastPage: paginationMeta.last_page,
          nextPageUrl: paginationMeta.next_page_url,
          prevPageUrl: paginationMeta.prev_page_url,
          from: paginationMeta.from,
          to: paginationMeta.to,
        }
      : null;

    return {
      applications,
      pagination,
      meta: payload.meta,
    };
  } catch (error) {
    console.error('Error fetching applications:', error);
    
    // Provide more helpful error messages
    if (error.code === 'ECONNABORTED') {
      const timeoutError = new Error('Request timeout - Server tidak merespons dalam waktu yang ditentukan. Periksa koneksi internet atau coba lagi nanti.');
      timeoutError.code = 'TIMEOUT';
      throw timeoutError;
    }
    
    if (error.code === 'ERR_NETWORK') {
      const networkError = new Error('Network error - Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      networkError.code = 'NETWORK_ERROR';
      throw networkError;
    }
    
    throw error;
  }
};

/**
 * Create/tambah aplikasi baru
 * Endpoint: POST /sections/{sectionId}/applications
 */
export const createApplication = async (applicationData) => {
  try {
    const sectionId = SECTION_IDS.APPLICATION_HERO_SECTION;
    const response = await apiClient.post(`/sections/${sectionId}/applications`, applicationData);
    const payload = response.data || {};

    // Transform response data
    if (payload.data) {
      return {
        application: transformApplicationData(payload.data),
        meta: payload.meta,
      };
    }

    return {
      application: null,
      meta: payload.meta,
    };
  } catch (error) {
    console.error('Error creating application:', error);
    
    // Provide more helpful error messages
    if (error.code === 'ECONNABORTED') {
      const timeoutError = new Error('Request timeout - Server tidak merespons dalam waktu yang ditentukan. Periksa koneksi internet atau coba lagi nanti.');
      timeoutError.code = 'TIMEOUT';
      throw timeoutError;
    }
    
    if (error.code === 'ERR_NETWORK') {
      const networkError = new Error('Network error - Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      networkError.code = 'NETWORK_ERROR';
      throw networkError;
    }

    // Handle validation errors from API
    if (error.response?.data?.errors) {
      // Log detail error untuk debugging
      console.error('Validation errors:', error.response.data.errors);
      
      // Buat pesan error yang lebih detail
      const errorMessages = Object.entries(error.response.data.errors)
        .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
        .join('; ');
      
      const validationError = new Error(errorMessages || 'Validasi gagal. Periksa kembali data yang diinput.');
      validationError.errors = error.response.data.errors;
      throw validationError;
    }

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    
    throw error;
  }
};

/**
 * Get detail aplikasi by ID
 * Endpoint: GET /sections/{sectionId}/applications/{applicationId}
 */
export const getApplicationById = async (applicationId) => {
  try {
    const sectionId = SECTION_IDS.APPLICATION_HERO_SECTION;
    const response = await apiClient.get(`/sections/${sectionId}/applications/${applicationId}`);
    const payload = response.data || {};

    if (payload.data) {
      return {
        application: transformApplicationData(payload.data),
        meta: payload.meta,
      };
    }

    return {
      application: null,
      meta: payload.meta,
    };
  } catch (error) {
    console.error('Error fetching application by ID:', error);
    
    if (error.code === 'ECONNABORTED') {
      const timeoutError = new Error('Request timeout - Server tidak merespons dalam waktu yang ditentukan. Periksa koneksi internet atau coba lagi nanti.');
      timeoutError.code = 'TIMEOUT';
      throw timeoutError;
    }
    
    if (error.code === 'ERR_NETWORK') {
      const networkError = new Error('Network error - Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      networkError.code = 'NETWORK_ERROR';
      throw networkError;
    }

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    
    throw error;
  }
};

/**
 * Update aplikasi
 * Endpoint: POST /sections/{sectionId}/applications/{applicationId}
 * Note: Backend menggunakan POST langsung untuk update (tanpa method spoofing)
 */
export const updateApplication = async (applicationId, applicationData) => {
  try {
    const sectionId = SECTION_IDS.APPLICATION_HERO_SECTION;
    
    // Hapus _method jika ada (backend tidak menggunakan method spoofing)
    if (applicationData instanceof FormData && applicationData.has('_method')) {
      applicationData.delete('_method');
    }
    
    // Gunakan POST langsung untuk update (beda dengan create karena ada applicationId di URL)
    // Interceptor sudah handle Content-Type untuk FormData
    const response = await apiClient.post(`/sections/${sectionId}/applications/${applicationId}`, applicationData);
    const payload = response.data || {};

    // Transform response data
    if (payload.data) {
      return {
        application: transformApplicationData(payload.data),
        meta: payload.meta,
      };
    }

    return {
      application: null,
      meta: payload.meta,
    };
  } catch (error) {
    console.error('Error updating application:', error);
    
    // Provide more helpful error messages
    if (error.code === 'ECONNABORTED') {
      const timeoutError = new Error('Request timeout - Server tidak merespons dalam waktu yang ditentukan. Periksa koneksi internet atau coba lagi nanti.');
      timeoutError.code = 'TIMEOUT';
      throw timeoutError;
    }
    
    if (error.code === 'ERR_NETWORK') {
      const networkError = new Error('Network error - Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      networkError.code = 'NETWORK_ERROR';
      throw networkError;
    }

    // Handle validation errors from API
    if (error.response?.data?.errors) {
      // Log detail error untuk debugging
      console.error('Validation errors:', error.response.data.errors);
      
      // Buat pesan error yang lebih detail
      const errorMessages = Object.entries(error.response.data.errors)
        .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
        .join('; ');
      
      const validationError = new Error(errorMessages || 'Validasi gagal. Periksa kembali data yang diinput.');
      validationError.errors = error.response.data.errors;
      throw validationError;
    }

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    
    throw error;
  }
};

/**
 * Delete aplikasi
 * Endpoint: DELETE /sections/{sectionId}/applications/{applicationId}
 */
export const deleteApplication = async (applicationId) => {
  if (!applicationId) {
    throw new Error("Application ID is required for deletion");
  }

  try {
    const sectionId = SECTION_IDS.APPLICATION_HERO_SECTION;
    const response = await apiClient.delete(`/sections/${sectionId}/applications/${applicationId}`);
    return response.data?.data;
  } catch (error) {
    console.error("Error deleting application:", error);
    throw error;
  }
};

export const transformApplicationData = (apiApplication) => ({
  id: apiApplication.id,
  name: apiApplication.name,
  slug: apiApplication.slug,
  leadInText: apiApplication.lead_in_text,
  description: apiApplication.description,
  image: apiApplication.image || '/images/phone1.png',
  buttonText: apiApplication.button_text,
  buttonLink: apiApplication.button_link,
  textColor: apiApplication.text_color,
  isActive: Boolean(apiApplication.is_active),
  section: apiApplication.section,
  createdAt: apiApplication.created_at,
  updatedAt: apiApplication.updated_at,
});

