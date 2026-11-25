import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const cartApi = {
  get: <T = unknown>() => api.get<T>(E.cart.root),
  add: <T = unknown>(body: unknown) => api.post<T>(E.cart.root, body),
  update: <T = unknown>(id: string, body: unknown) => api.patch<T>(E.cart.item(id), body),
  remove: <T = unknown>(id: string) => api.delete<T>(E.cart.item(id)),
  clear: <T = unknown>() => api.delete<T>(E.cart.root),
  merge: <T = unknown>(body: unknown) => api.post<T>(E.cart.merge, body),
};
