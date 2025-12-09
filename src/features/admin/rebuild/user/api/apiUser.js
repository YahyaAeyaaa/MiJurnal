import { useApiClient } from "../../../../../hooks/useApiClient";

export const useUserApi = () => {
  const api = useApiClient()
  
  const list = async (params = {}) => {
    const response = await api.get("/user", { params });
    return response;
  };

  const detail = async (id) => {
    const response = await api.get(`/user/${id}`);
    return response;
  };

  // Detail untuk guru
  const detailTeacher = async (id) => {
    const response = await api.get(`/teacher/${id}`);
    return response;
  };

  // Detail untuk sisa
  const detailStudent = async (id) => {
    const response = await api.get(`/student/${id}`);
    return response;
  };

  return {
    list,
    detail,
    detailTeacher,
    detailStudent,
  };
};