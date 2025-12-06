import apiClient from "../../../lib/axios";
import { Toasts } from "../../../utils/Toast";

const STORAGE_KEYS = {
  token: "token",
  user: "user",
  rememberedEmail: "remembered_email",
};

const readFromStorages = (key) => {
  return localStorage.getItem(key) || sessionStorage.getItem(key);
};

const getActiveSessionStorage = () => {
  if (typeof window === "undefined") return null;
  if (localStorage.getItem(STORAGE_KEYS.token) || localStorage.getItem(STORAGE_KEYS.user)) {
    return localStorage;
  }
  if (sessionStorage.getItem(STORAGE_KEYS.token) || sessionStorage.getItem(STORAGE_KEYS.user)) {
    return sessionStorage;
  }
  return null;
};

const writeSessionData = (payload, targetStorage) => {
  if (!payload || typeof window === "undefined") return;
  const storage = targetStorage || getActiveSessionStorage();
  if (!storage) return;

  if (payload.token) {
    storage.setItem(STORAGE_KEYS.token, payload.token);
  }
  storage.setItem(STORAGE_KEYS.user, JSON.stringify(payload));
};

export const login = async ({ email, password, loginType = "admin" }) => {
  const endpoint = loginType === "school" ? "/auth/login-school" : "/auth/login";
  const response = await apiClient.post(endpoint, { email, password });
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

export const saveRememberedEmail = (email) => {
  if (typeof window === "undefined" || !email) return;
  localStorage.setItem(STORAGE_KEYS.rememberedEmail, email);
};

export const getRememberedEmail = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEYS.rememberedEmail) || null;
};

export const clearRememberedEmail = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.rememberedEmail);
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

//  untuk ambil role dari response
const extractUserRole = (data) => {
  if (data?.profile?.user?.role) {
    return data.profile.user.role;
  }
  
  if (data?.roles && data.roles.length > 0) {
    return data.roles[0].name;
  }
  
  return null;
};

export const getCurrentUser = async () => {
  return getStoredUser();
};

export const subscribeToSessionUser = (callback) => {
  if (typeof window === "undefined" || typeof callback !== "function") {
    return () => {};
  }

  let isActive = true;

  const emit = (user) => {
    if (isActive) {
      callback(user);
    }
  };

  emit(getStoredUser());

  getCurrentUser()
    .then((user) => emit(user))
    .catch((error) => console.error("Failed to initialize session user:", error));

  const handleStorage = () => emit(getStoredUser());
  window.addEventListener("storage", handleStorage);

  return () => {
    isActive = false;
    window.removeEventListener("storage", handleStorage);
  };
};

const extractErrorMessage = (error) => {
  return (
    error?.response?.data?.meta?.message ||
    error?.response?.data?.message ||
    error?.message ||
    "Terjadi kesalahan saat masuk. Silakan coba lagi."
  );
};

export const handleLoginFlow = async ({ credentials, remember, redirectPath, navigate, loginType = "admin" }) => {
  try {
    const { data, meta } = await login({ ...credentials, loginType });
    persistSession(data, remember);

    if (remember && credentials.email) {
      saveRememberedEmail(credentials.email);
    } else {
      clearRememberedEmail();
    }

    const welcomeName = data?.profile?.name;
    
    // ambil role untuk redirect logic
    const userRole = extractUserRole(data);

    Toasts(
      "success",
      3000,
      meta?.message || "Login berhasil",
      welcomeName ? `Selamat datang, ${welcomeName}!` : undefined
    );

    // redirect berdasarkan role
    let finalRedirectPath = redirectPath;
    
    if (userRole === "school") {
      finalRedirectPath = "/sekolah/dashboard";
    } else if (userRole === "admin") {
      finalRedirectPath = "/admin/dashboard";
    }

    navigate(finalRedirectPath, { replace: true });

    return { success: true, data, meta, role: userRole };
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
    const status = error?.response?.status;
    const isUnauthorized = status === 401;
    const message = extractErrorMessage(error);

    Toasts(
      isUnauthorized ? "success" : "error",
      3000,
      isUnauthorized ? "Sesi berakhir" : "Logout gagal",
      isUnauthorized ? "Sesi kamu sudah tidak aktif. Silakan login kembali." : message
    );
    clearSession();
    return { success: isUnauthorized ? true : false, message };
  }
};

export default {
  login,
  handleLoginFlow,
  logout,
  getStoredUser,
  getCurrentUser,
  subscribeToSessionUser,
  clearSession,
  saveRememberedEmail,
  getRememberedEmail,
  clearRememberedEmail,
  extractUserRole,
};