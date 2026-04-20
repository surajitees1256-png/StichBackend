require("dotenv").config(); // ✅ load env first

const express = require("express");
const cors = require("cors");
const connectdb = require("./src/db/db.js");
const authRoutes = require("./src/router/auth.route.js");
const productRoutes = require("./src/router/product.router.js");
const cartRoutes = require("./src/router/cart.route.js");

const app = express();
app.use(cors());
const PORT = process.env.PORT || 6000;

// ✅ Middleware
app.use(express.json());

// ✅ Check env
if (!process.env.DB_URI) {
  console.error("❌ DB_URI is missing in .env file");
  process.exit(1);
}

// ✅ Connect DB
connectdb();

// ✅ Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api", authRoutes);
app.use("/api", productRoutes);
app.use("/api/cart", cartRoutes);

// ✅ Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on PORT: ${PORT}`);
});