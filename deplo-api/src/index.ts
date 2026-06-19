import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { db } from "./db/config";
import { products } from "./db/schema/product";

const app = new Hono();

app.use("*", cors());

app.get("/products", async (c) => {
  const all = await db.select().from(products);
  return c.json(all);
});

app.post("/products", async (c) => {
  const body = await c.req.json<{
    name: string;
    description?: string;
    price: number;
  }>();

  const [product] = await db
    .insert(products)
    .values({
      name: body.name,
      description: body.description ?? null,
      price: body.price,
    })
    .returning();

  return c.json(product, 201);
});

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

export default app;
