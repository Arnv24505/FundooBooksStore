import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "./endpoints";
export const booksApi = {
  list: <T = unknown>(params?: unknown) => api.get<T>(E.books.list, { params }),
  detail: <T = unknown>(id: string) => api.get<T>(E.books.detail(id)),
  facets: <T = unknown>() => api.get<T>(E.books.facets),
  related: <T = unknown>(id: string) => api.get<T>(E.books.related(id)),
  addReview: <T = unknown>(id: string, body: unknown) => api.post<T>(E.books.reviews(id), body),
};
