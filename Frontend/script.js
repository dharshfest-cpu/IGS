const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// JSON data accept panna
app.use(express.json());

// CORS enable panna
app.use(cors());
// ======================
// MySQL Connection
// ======================

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dharshni@123",
  database: "database0"
});


// ======================
// Connect MySQL
// ======================

db.connect((err) => {
  if (err) {
    console.log("❌ MySQL Connection Failed");
    console.log(err);
  } else {
    console.log("✅ MySQL Connected");
  }
});


// ======================
// Home Route
// ======================

app.get("/", (req, res) => {
  res.send("Server is working 👍");
});


// ======================
// API Test Route
// ======================

app.get("/api", (req, res) => {
  res.json({ message: "API working fine 👍" });
});


// ======================
// GET CUSTOMERS
// ======================

app.get("/customers", (req, res) => {

  const sql = "SELECT * FROM customers";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.send("Error fetching customers");
    }

    res.json(result);
  });
});


// ======================
// ADD CUSTOMER
// ======================

app.post("/customers", (req, res) => {

  const { name, email, phone, address } = req.body;

  const sql =
    "INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, phone, address], (err, result) => {

    if (err) {
      console.log("DB Error:", err);
      return res.status(500).send("Error saving customer");
    }

    // 👇 customerId return pannum
    res.json({
      success: true,
      customerId: result.insertId
    });

  });
});


// ======================
// ADD PRODUCT
// ======================

app.post("/products", (req, res) => {

  // 👇 customerId add pannirukom
  const { customerId, productName, price, quantity } = req.body;

  const sql =
    "INSERT INTO products (customer_id, product_name, price, quantity) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [customerId, productName, price, quantity],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.send("Error adding product");
      }

      res.json({
        success: true,
        productId: result.insertId
      });

    }
  );
});


// ======================
// GET PRODUCTS
// ======================

app.get("/products", (req, res) => {

  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.send("Error fetching products");
    }

    res.json(result);
  });
});


// ======================
// START SERVER
// ======================

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});