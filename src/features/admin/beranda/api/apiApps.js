import { useApiClient } from "../../../../hooks/useApiClient";

export function useAppsApi() {
  const api = useApiClient();

  return {
    list: () => api.get(`/applications`),   
    getSection: () => api.get(`/landing-apps`),  
    createRecord: (payload) => api.post(`/landing-apps`, payload),    
    updateRecord: (recordId, payload) => api.put(`/landing-apps/${recordId}`, payload),    
    deleteRecord: (recordId) => api.delete(`/landing-apps/${recordId}`),
  };
}