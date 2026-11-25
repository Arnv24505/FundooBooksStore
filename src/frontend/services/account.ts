import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const accountApi = {
  addresses: <T = unknown>() => api.get<T>(E.addresses.root),
  createAddress: <T = unknown>(body: unknown) => api.post<T>(E.addresses.root, body),
  updateAddress: <T = unknown>(id: string, body: unknown) => api.patch<T>(E.addresses.item(id), body),
  deleteAddress: <T = unknown>(id: string) => api.delete<T>(E.addresses.item(id)),
  createStockAlert: <T = unknown>(body: unknown) => api.post<T>(E.stockAlerts, body),
};
