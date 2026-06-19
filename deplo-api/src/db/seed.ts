import "dotenv/config";
import { db } from "./config";
import { products } from "./schema/product";

const sampleProducts = [
  { name: "Laptop Pro", description: "High-performance laptop for developers", price: 1299.99 },
  { name: "Wireless Mouse", description: "Ergonomic wireless mouse with long battery life", price: 49.99 },
  { name: "Mechanical Keyboard", description: "RGB mechanical keyboard with Cherry MX switches", price: 149.99 },
  { name: "USB-C Hub", description: "7-in-1 USB-C hub with HDMI and SD card reader", price: 39.99 },
  { name: "Monitor 27\"", description: "4K IPS monitor with 144Hz refresh rate", price: 449.99 },
];

async function seed() {
  await db.insert(products).values(sampleProducts);
  console.log(`Seeded ${sampleProducts.length} products`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
