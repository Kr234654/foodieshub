import type { CartItem, MenuItem } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "";

export async function getMenu(): Promise<MenuItem[]> {
  const res = await fetch(`${BASE}/api/menu`);
  if (!res.ok) throw new Error("menu");
  return res.json();
}

export async function placeOrder(cart: CartItem[]) {
  const res = await fetch(`${BASE}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: cart.map(({ id, qty }) => ({ id, qty })) }),
  });
  if (!res.ok) throw new Error("order");
  return res.json() as Promise<{ orderId: string; total: number }>;
}
