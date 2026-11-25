export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register", login: "/auth/login", logout: "/auth/logout",
    me: "/auth/me", profile: "/auth/profile", forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password", google: "/api/auth/google",
  },
  books: {
    list: "/books", facets: "/books/facets",
    detail: (id: string) => `/books/${encodeURIComponent(id)}`,
    related: (id: string) => `/books/${encodeURIComponent(id)}/related`,
    reviews: (id: string) => `/books/${encodeURIComponent(id)}/reviews`,
  },
  cart: { root: "/cart", item: (id: string) => `/cart/${encodeURIComponent(id)}`, merge: "/cart/merge" },
  wishlist: { root: "/wishlist", item: (id: string) => `/wishlist/${encodeURIComponent(id)}` },
  orders: { root: "/orders", item: (id: string) => `/orders/${encodeURIComponent(id)}` },
  addresses: { root: "/addresses", item: (id: string) => `/addresses/${encodeURIComponent(id)}` },
  stockAlerts: "/stock-alerts",
  admin: {
    stats: "/admin/stats", books: "/admin/books", book: (id: string) => `/admin/books/${encodeURIComponent(id)}`,
    orders: "/admin/orders", order: (id: string) => `/admin/orders/${encodeURIComponent(id)}`,
    users: "/admin/users", user: (id: string) => `/admin/users/${encodeURIComponent(id)}`,
  },
} as const;
