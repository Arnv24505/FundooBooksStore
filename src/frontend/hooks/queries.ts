"use client";


import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { accountApi, authApi, booksApi, cartApi, wishlistApi } from "@/frontend/services";
import { api } from "@/frontend/lib/apiClient";
import { API_ENDPOINTS as E } from "@/frontend/services/endpoints";
import { useAppDispatch, useAppSelector } from "@/frontend/store/hooks";
import { hydrateWishlist, setWishlisted } from "@/frontend/store/actions";
import type {
  Address,
  ApiEnvelope,
  Book,
  BookFacets,
  CartData,
  Order,
  Review,
  ReviewSummary,
  SafeUser,
} from "@/frontend/types";

export type CatalogFilters = {
  search?: string;
  category?: string;
  author?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: string;
};

export async function fetchBooksPage(filters: CatalogFilters, page: number, limit = 12) {
  const { data } = await booksApi.list<ApiEnvelope<Book[]>>({ ...filters, page, limit });
  return data;
}

export function useBooks(filters: CatalogFilters, page = 1, limit = 12) {
  return useQuery({
    queryKey: ["books", filters, page, limit],
    queryFn: () => fetchBooksPage(filters, page, limit),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      const { data } = await booksApi.detail<ApiEnvelope<Book> & { reviews: { data: Review[]; summary: ReviewSummary } }>(id);
      return data;
    },
    enabled: Boolean(id),
  });
}

export function useRelatedBooks(id: string) {
  return useQuery({
    queryKey: ["book", id, "related"],
    queryFn: async () => {
      const { data } = await booksApi.related<ApiEnvelope<Book[]>>(id);
      return data.data;
    },
    enabled: Boolean(id),
  });
}

export function useFacets() {
  return useQuery({
    queryKey: ["book-facets"],
    queryFn: async () => {
      const { data } = await booksApi.facets<ApiEnvelope<BookFacets>>();
      return data.data;
    },
    staleTime: 10 * 60_000,
  });
}

export function useServerCart() {
  const user = useAppSelector((state) => state.auth.user);
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const { data } = await cartApi.get<ApiEnvelope<CartData>>();
      return data.data;
    },
    enabled: Boolean(user),
    staleTime: 15_000,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookId, quantity }: { bookId: string; quantity: number }) => {
      const { data } = await cartApi.add<ApiEnvelope<CartData>>({ bookId, quantity });
      return data.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["cart"], data);
      void queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookId, quantity }: { bookId: string; quantity: number }) => {
      const { data } = await cartApi.update<ApiEnvelope<CartData>>(bookId, { quantity });
      return data.data;
    },
    onSuccess: (data) => queryClient.setQueryData(["cart"], data),
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookId: string) => {
      const { data } = await cartApi.remove<ApiEnvelope<CartData>>(bookId);
      return data.data;
    },
    onSuccess: (data) => queryClient.setQueryData(["cart"], data),
  });
}

export function useWishlist() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => {
      const { data } = await wishlistApi.get<ApiEnvelope<{ items: Book[] }> & { ids: string[] }>();
      dispatch(hydrateWishlist(data.ids));
      return { books: data.data.items, ids: data.ids };
    },
    enabled: Boolean(user),
    staleTime: 30_000,
  });
}

export function useToggleWishlist() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: async ({ bookId, add }: { bookId: string; add: boolean }) => {
      if (add) await wishlistApi.add({ bookId });
      else await wishlistApi.remove(bookId);
      return { bookId, add };
    },
    onMutate: ({ bookId, add }) => {
      dispatch(setWishlisted({ bookId, saved: add }));
    },
    onError: (_err, { bookId, add }) => {
      dispatch(setWishlisted({ bookId, saved: !add })); // roll back
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export function useAddresses() {
  const user = useAppSelector((state) => state.auth.user);
  return useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      const { data } = await accountApi.addresses<ApiEnvelope<Address[]>>();
      return data.data;
    },
    enabled: Boolean(user),
    staleTime: 30_000,
  });
}

export function useOrders() {
  const user = useAppSelector((state) => state.auth.user);
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data } = await api.get<ApiEnvelope<Order[]>>(E.orders.root);
      return data.data;
    },
    enabled: Boolean(user),
    staleTime: 15_000,
  });
}

export function useOrder(id: string) {
  const user = useAppSelector((state) => state.auth.user);
  return useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const { data } = await api.get<ApiEnvelope<Order>>(E.orders.item(id));
      return data.data;
    },
    enabled: Boolean(id && user),
  });
}

export function useProfile() {
  const user = useAppSelector((state) => state.auth.user);
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data } = await authApi.me<ApiEnvelope<SafeUser | null>>();
      return data.data;
    },
    enabled: Boolean(user),
  });
}
