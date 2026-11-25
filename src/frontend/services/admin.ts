import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const adminApi = {
  stats: <T = unknown>() => api.get<T>(E.admin.stats),
  books: <T = unknown>(params?: unknown) => api.get<T>(E.admin.books, { params }),
  createBook: <T = unknown>(body: unknown) => api.post<T>(E.admin.books, body),
  getBook: <T = unknown>(id: string) => api.get<T>(E.admin.book(id)),
  updateBook: <T = unknown>(id: string, body: unknown) => api.patch<T>(E.admin.book(id), body),
  deleteBook: <T = unknown>(id: string) => api.delete<T>(E.admin.book(id)),
  orders: <T = unknown>(params?: unknown) => api.get<T>(E.admin.orders, { params }),
  order: <T = unknown>(id: string) => api.get<T>(E.admin.order(id)),
  updateOrder: <T = unknown>(id: string, body: unknown) => api.patch<T>(E.admin.order(id), body),
  users: <T = unknown>(params?: unknown) => api.get<T>(E.admin.users, { params }),
  updateUser: <T = unknown>(id: string, body: unknown) => api.patch<T>(E.admin.user(id), body),
};
