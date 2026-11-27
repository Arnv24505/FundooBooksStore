import { describe, expect, it } from "vitest";
import { isOrder } from "./orderGaurd";

const good = {
  _id: "1",
  status: "placed",
  total: 499,
  createdAt: "2026-11-01T10:00:00.000Z",
  items: [{ title: "Dune", price: 499 }],
};

describe("isOrder", () => {
  it("accepts a complete order", () => expect(isOrder(good)).toBe(true));

  it.each([
    ["null items", { ...good, items: null }],
    ["empty items", { ...good, items: [] }],
    ["null total", { ...good, total: null }],
    ["bad date", { ...good, createdAt: "nope" }],
    ["item without title", { ...good, items: [{ price: 1 }] }],
    ["null", null],
  ])("rejects %s", (_name, value) => expect(isOrder(value)).toBe(false));

  it("one bad order does not hide the others", () => {
    const list: unknown[] = [good, { ...good, _id: "2", items: null }, { ...good, _id: "3" }];
    expect(list.filter(isOrder).map((o) => o._id)).toEqual(["1", "3"]);
  });
});