import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const wishlistApi = {
  get: <T = unknown>() => api.get<T>(E.wishlist.root),
  add: <T = unknown>(body: unknown) => api.post<T>(E.wishlist.root, body),
  remove: <T = unknown>(id: string) => api.delete<T>(E.wishlist.item(id)),
};
