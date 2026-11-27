
import { Order } from "@/frontend/types";

const isObj = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export function isOrder(value: unknown): value is Order {
  return (
    isObj(value) &&
    typeof value._id === "string" &&
    typeof value.orderNumber === "string" &&
    typeof value.total === "number" &&
    typeof value.createdAt === "string" &&
    !Number.isNaN(Date.parse(value.createdAt)) &&
    Array.isArray(value.items) &&
    value.items.length > 0 &&
    value.items.every(
      (item) =>
        isObj(item) &&
        typeof item.bookId === "string" &&
        typeof item.title === "string" &&
        typeof item.author === "string" &&
        typeof item.price === "number" &&
        typeof item.quantity === "number"
    )
  );
}
