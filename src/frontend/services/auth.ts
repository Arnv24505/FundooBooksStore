import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const authApi = {
  me: <T = unknown>() => api.get<T>(E.auth.me),
  login: <T = unknown>(body: unknown) => api.post<T>(E.auth.login, body),
  register: <T = unknown>(body: unknown) => api.post<T>(E.auth.register, body),
  logout: <T = unknown>() => api.post<T>(E.auth.logout),
  forgotPassword: <T = unknown>(body: unknown) => api.post<T>(E.auth.forgotPassword, body),
  resetPassword: <T = unknown>(body: unknown) => api.post<T>(E.auth.resetPassword, body),
  updateProfile: <T = unknown>(body: unknown) => api.patch<T>(E.auth.profile, body),
};
