import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export type OrdersPage = {
    data: unknown[]
    pagination: { page:number, limit:number, total:number }
}

export const OrdersApi = createApi({
    reducerPath: "ordersApi",
    baseQuery: fetchBaseQuery({baseUrl: "/api"}),
    keepUnusedDataFor: 60,
    endpoints: (build)=>({
        getOrders: build.query<OrdersPage, { page: number; limit:number }>({
            query: ({ page, limit }) => `/orders?page=${page}&limit=${limit}`
        })
    })
})

export const { useGetOrdersQuery } = OrdersApi