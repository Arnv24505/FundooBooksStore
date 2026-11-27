"use client";


import Link from "next/link";
import { Button, Empty, Pagination, Skeleton } from "antd";
import { ShoppingOutlined } from "@ant-design/icons";
import BookCover from "@/frontend/components/books/BookCover";
import { formatINR } from "@/shared/lib/money";
import { formatAuthorName } from "@/frontend/lib/format";
import { useOrders } from "@/frontend/hooks/queries";
import type { Order, OrderStatus } from "@/frontend/types";
import { useState } from "react";
import { useAppSelector } from "@/frontend/store/hooks";
import { useGetOrdersQuery } from "@/frontend/store/ordersApi";
import { isOrder } from "@/frontend/lib/orderGaurd";
import ErrorBoundary from "../common/ErrorBoundary";

const PAGE_SIZE = 5

export function orderDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function placedLabel(order: Order): { text: string; status: OrderStatus } {
  const date = new Date(order.createdAt).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
  const labels: Partial<Record<OrderStatus, string>> = {
    delivered: "Delivered on",
    cancelled: "Cancelled on",
    shipped: "Shipped on",
  };
  return {
    text: `${labels[order.status] ?? "Order Placed on"} ${date}`,
    status: order.status,
  };
}

function BrokenRow(){
  return (
    <article className="order-row">
      <p>We couldn&apos;t display this order. Please contact support if this keeps happening.</p>
    </article>
  )
}

function OrderRow({ order }: { order: Order }){
  const item = order.items[0]
  const placed = placedLabel(order)
  return (
    <article className="order-row">
      <Link href = {`/orders/${order._id}`} className="order-info">
        <BookCover src={item.coverImage} title={item.title} className="order-cover"/>
        <div className="order-info-body">
          <span className="order-book-title">{item.title}</span>
          <p className="order-book-author">
            by {formatAuthorName(item.author)}
            {order.items.length>1?`.+${order.items.length-1} more`: ""}
          </p>
          <div className="order-price">
            <span className="price-now">{formatINR(item.price)}</span>
            {item.originalPrice !== undefined && item.originalPrice > item.price?(
              <span className="price-was">{formatINR(item.originalPrice)}</span>
            ): null}
          </div>
        </div>
      </Link>

      <div className="order-status-col">
        <div className={`order-placed ${placed.status}`}>
          <span className="order-dot"/>
          {placed.text}
        </div>
      </div>
    </article>
  )
}

export default function OrdersClient() {
  const [page, setPage] = useState(1)
  const user = useAppSelector((state)=>state.auth.user)
  const ready = useAppSelector((state)=>state.auth.ready)
  const {
  data,
  isLoading,
  isFetching,
  isError,
  refetch,
} = useGetOrdersQuery(
  { page, limit: PAGE_SIZE },
  { skip: !user || !ready }
);

const list = data?.data ?? [];
const total = data?.pagination.total ?? 0;

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container-page breadcrumb-inner">
          <Link href="/">Home /</Link>
          <span className="breadcrumb-current">My Order</span>
        </div>
      </div>

      <div className="container-account account-page">
        
{isLoading && !data ? (
  <div className="account-shell account-loading">
    <Skeleton active paragraph={{ rows: 8 }} />
  </div>
) : isError && !data ? (
  <div className="account-shell account-empty">
    <Empty description="We couldn't load your orders" />
    <Button
      type="primary"
      onClick={() => refetch()}
      style={{ marginTop: 16 }}
    >
      Try again
    </Button>
  </div>
) : list.length === 0 && !isFetching ? (
  <div className="account-shell account-empty">
    <Empty description="You haven't placed an order yet." />
    <Button
      type="primary"
      href="/"
      icon={<ShoppingOutlined />}
      style={{ marginTop: 16 }}
    >
      Start shopping
    </Button>
  </div>
) : (
  <>
    {isError && (
      <p role="alert" className="order-fetch-error">
        Couldn't refresh orders. Previously loaded orders are still available.
        <Button type="link" onClick={() => refetch()}>
          Retry
        </Button>
      </p>
    )}

    <div className="order-list">
      {list.map((raw, i) =>
        isOrder(raw) ? (
          <ErrorBoundary key={raw._id} fallback={<BrokenRow />}>
            <OrderRow order={raw} />
          </ErrorBoundary>
        ) : (
          <BrokenRow key={i} />
        )
      )}
    </div>

    <Pagination
      current={page}
      pageSize={PAGE_SIZE}
      total={total}
      onChange={setPage}
      showSizeChanger={false}
      hideOnSinglePage
      style={{ marginTop: 24, textAlign: "center" }}
    />
  </>
)}

      </div>
    </>
  );
}



