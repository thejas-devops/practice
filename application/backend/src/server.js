require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sql = require("mssql");

const app = express();
const port = Number(process.env.PORT || 3000);
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

let pool;
let memoryProducts = [
  { id: 1, name: "Azure Fundamentals Handbook", price: 19.99, stock: 25 },
  { id: 2, name: "Cloud Storage Starter Kit", price: 29.5, stock: 12 }
];

async function getProducts() {
  if (pool) {
    const result = await pool.request().query(
      "SELECT Id AS id, Name AS name, Price AS price, Stock AS stock FROM dbo.Products ORDER BY Id"
    );
    return result.recordset;
  }
  return memoryProducts;
}

app.get("/health", (_req, res) => res.json({ status: "healthy", service: "cloudkart-api" }));

app.get("/api/products", async (_req, res) => {
  try { res.json(await getProducts()); }
  catch (err) { res.status(500).json({ error: "Could not retrieve products", detail: err.message }); }
});

app.post("/api/products", async (req, res) => {
  const { name, price, stock = 0 } = req.body || {};
  if (!name || typeof price !== "number" || price < 0 || !Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ error: "Provide name, non-negative numeric price and non-negative integer stock." });
  }
  try {
    if (pool) {
      const result = await pool.request()
        .input("name", sql.NVarChar(150), name)
        .input("price", sql.Decimal(10, 2), price)
        .input("stock", sql.Int, stock)
        .query("INSERT INTO dbo.Products (Name, Price, Stock) OUTPUT INSERTED.Id AS id, INSERTED.Name AS name, INSERTED.Price AS price, INSERTED.Stock AS stock VALUES (@name, @price, @stock)");
      return res.status(201).json(result.recordset[0]);
    }
    const product = { id: Date.now(), name, price, stock };
    memoryProducts.push(product);
    return res.status(201).json(product);
  } catch (err) {
    return res.status(500).json({ error: "Could not create product", detail: err.message });
  }
});

async function start() {
  if (String(process.env.SQL_ENABLED).toLowerCase() === "true") {
    pool = await sql.connect({
      server: process.env.SQL_SERVER,
      database: process.env.SQL_DATABASE,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      options: { encrypt: String(process.env.SQL_ENCRYPT).toLowerCase() !== "false", trustServerCertificate: false }
    });
    console.log("Connected to Azure SQL.");
  }
  app.listen(port, "0.0.0.0", () => console.log(`CloudKart API listening on ${port}`));
}
start().catch(err => { console.error("Startup failed:", err); process.exit(1); });
