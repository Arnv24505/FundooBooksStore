"use client";


import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/frontend/services";
import type {
  AdminEnvelope,
  AdminOrder,
  AdminStats,
  AdminUser,
  Book,
  OrderStatus,
} from "@/frontend/types";

export type AdminBookListParams = {
  page: number;
  limit: number;
  search?: string;
  lowStock?: boolean;
};

export type AdminOrderListParams = {
  page: number;
  limit: number;
  search?: string;
  status?: OrderStatus;
};

export type AdminUserListParams = {
  page: number;
  limit: number;
  search?: string;
};

export type AdminBookPayload = {
  title: string;
  authors: Array<{ name: string }>;
  subjects?: string[];
  languages?: string[];
  coverImage?: string;
  description?: string;
  publisher?: string;
  isbn?: string;
  price: number;
  originalPrice?: number;
  stock: number;
  binding?: string;
};

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: async () => {
      const { data } = await adminApi.stats<AdminEnvelope<AdminStats>>();
      return data.data;
    },
  });
}

export function useAdminBook(id: string) {
  return useQuery({
    queryKey: ["admin", "book", id],
    queryFn: async () => {
      const { data } = await adminApi.getBook<AdminEnvelope<Book>>(id);
      return data.data;
    },
    enabled: Boolean(id),
  });
}

export function useAdminBooks(params: AdminBookListParams) {
  return useQuery({
    queryKey: ["admin", "books", params],
    queryFn: async () => {
      const { data } = await adminApi.books<AdminEnvelope<Book[]>>({ ...params, lowStock: params.lowStock ? "true" : undefined });
      return data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useCreateAdminBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: AdminBookPayload) => {
      const { data } = await adminApi.createBook<AdminEnvelope<Book>>(payload);
      return data.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "books"] });
      void queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
      void queryClient.invalidateQueries({ queryKey: ["books"] });
      void queryClient.invalidateQueries({ queryKey: ["book-facets"] });
    },
  });
}

export function useUpdateAdminBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: Partial<AdminBookPayload> }) => {
      const { data } = await adminApi.updateBook<AdminEnvelope<Book>>(id, payload);
      return data.data;
    },
    onSuccess: (book) => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "books"] });
      void queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
      void queryClient.invalidateQueries({ queryKey: ["books"] });
      void queryClient.invalidateQueries({ queryKey: ["book", book._id] });
      void queryClient.invalidateQueries({ queryKey: ["book-facets"] });
    },
  });
}

export function useDeleteAdminBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.deleteBook(id);
      return id;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "books"] });
      void queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
      void queryClient.invalidateQueries({ queryKey: ["books"] });
      void queryClient.invalidateQueries({ queryKey: ["book-facets"] });
    },
  });
}

export function useAdminOrders(params: AdminOrderListParams) {
  return useQuery({
    queryKey: ["admin", "orders", params],
    queryFn: async () => {
      const { data } = await adminApi.orders<AdminEnvelope<AdminOrder[]>>({ ...params, status: params.status || undefined });
      return data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useAdminOrder(id: string | null) {
  return useQuery({
    queryKey: ["admin", "order", id],
    queryFn: async () => {
      if (!id) throw new Error("Order id is required");
      const { data } = await adminApi.order<AdminEnvelope<AdminOrder>>(id);
      return data.data;
    },
    enabled: Boolean(id),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: OrderStatus }) => {
      const { data } = await adminApi.updateOrder<AdminEnvelope<AdminOrder>>(id, { status });
      return data.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
      void queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
      void queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useAdminUsers(params: AdminUserListParams) {
  return useQuery({
    queryKey: ["admin", "users", params],
    queryFn: async () => {
      const { data } = await adminApi.users<AdminEnvelope<AdminUser[]>>(params);
      return data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: string; role: AdminUser["role"] }) => {
      const { data } = await adminApi.updateUser<AdminEnvelope<AdminUser>>(id, { role });
      return data.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
}
