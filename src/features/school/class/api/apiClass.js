import { useApiClient } from "../../../../hooks/useApiClient";

export const useClassApi = () => {
  const api = useApiClient();
  
  const list = async (params = {}) => {
    const response = await api.get("/school-classrooms", { params });
    return response;
  };

  const detail = async (id, params = {}) => { 
    const response = await api.get(`/school-classrooms/${id}`, { params });
    return response;
  };

  const detailAssignment = async (id, params = {}) => {
    const response = await api.get(`/assignments/${id}`, { params });
    return response;
  };

  const detailJournal = async (id, params = {}) => {
    const response = await api.get(`/journals/${id}`, { params });
    return response;
  };

  return {
    list,
    detail,
    detailAssignment,
    detailJournal
  };
};