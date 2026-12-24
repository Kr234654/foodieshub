import express from "express";
import cors from "cors";
import { randomUUID } from "node:crypto";
import menu from "../../src/data/menuData.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/api/menu", (_req, res) => { res.json(menu); });

// Price server par calculate hota hai, client par bharosa nahi
app.post("/api/orders", (req, res) => {
  const items: unknown = req.body?.items;
  let total = 0;
  const valid = Array.isArray(items) && items.length > 0 && items.every((i) => {
    const dish = menu.find((m) => m.id === i?.id);
    if (!dish || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 20) return false;
    total += dish.price * i.qty;
    return true;
  });
  if (!valid) {
    res.status(400).json({ error: "Invalid order" });
    return;
  }
  res.status(201).json({ orderId: randomUUID(), total });
});

app.listen(Number(process.env.PORT ?? 4000), () => console.log("API ready"));
