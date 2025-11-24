import apiClient from '../../../../lib/axios';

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

