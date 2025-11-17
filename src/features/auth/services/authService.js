import apiClient from "../../../lib/axios";
import { Toasts } from "../../../utils/Toast";

const STORAGE_KEYS = {
  token: "token",
  user: "user",
};

const readFromStorages = (key) => {
  return localStorage.getItem(key) || sessionStorage.getItem(key);
};

export const login = async ({ email, password }) => {
  const response = await apiClient.post("/auth/login", { email, password });
  return response.data;
};

const persistSession = (payload, remember) => {
  if (!payload?.token) return;

  const storage = remember ? localStorage : sessionStorage;
  const alternateStorage = remember ? sessionStorage : localStorage;

  storage.setItem(STORAGE_KEYS.token, payload.token);
  storage.setItem(STORAGE_KEYS.user, JSON.stringify(payload));

  alternateStorage.removeItem(STORAGE_KEYS.token);
  alternateStorage.removeItem(STORAGE_KEYS.user);
};

export const clearSession = () => {
  [localStorage, sessionStorage].forEach((storage) => {
    storage.removeItem(STORAGE_KEYS.token);
    storage.removeItem(STORAGE_KEYS.user);
  });
};

export const getStoredUser = () => {
  const raw = readFromStorages(STORAGE_KEYS.user);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to parse stored user", error);
    clearSession();
    return null;
  }
};

const extractErrorMessage = (error) => {
  return (
    error?.response?.data?.meta?.message ||
    error?.response?.data?.message ||
    error?.message ||
    "Terjadi kesalahan saat masuk. Silakan coba lagi."
  );
};

export const handleLoginFlow = async ({ credentials, remember, redirectPath, navigate }) => {
  try {
    const response = await login(credentials);
    persistSession(response.data, remember);

    const welcomeName = response.data?.profile?.name;

    Toasts(
      "success",
      3000,
      response.meta?.message || "Login berhasil",
      welcomeName ? `Selamat datang, ${welcomeName}!` : undefined
    );

    navigate(redirectPath, { replace: true });

    return { success: true, data: response.data };
  } catch (error) {
    const message = extractErrorMessage(error);
    Toasts("error", 4000, "Login gagal", message);
    return { success: false, message };
  }
};

export const logout = async () => {
  try {
    const response = await apiClient.post("/auth/logout");
    const message = response?.data?.message || response?.data?.meta?.message || "Logout berhasil";

    Toasts("success", 3000, "Sesi berakhir", message);
    clearSession();

    return { success: true, message };
  } catch (error) {
    const message = extractErrorMessage(error);
    Toasts("error", 4000, "Logout Berhasil", message);
    clearSession();
    return { success: false, message };
  }
};

export default {
  login,
  handleLoginFlow,
  logout,
  getStoredUser,
  clearSession,
};

