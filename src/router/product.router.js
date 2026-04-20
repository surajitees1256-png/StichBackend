const express = require("express");
const router = express.Router();

const {
  registerProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getSingleProduct,
} = require("../controler/product.controler.js");

const upload = require("../middleware/upload.js");
const authMiddleware = require("../middleware/auth.js");
const adminMiddleware = require("../middleware/admin.js");

// PUBLIC
router.get("/products", getAllProducts);
router.get("/product/:id", getSingleProduct);

// PROTECTED (ADMIN ONLY)
router.post(
  "/product/add",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  registerProduct
);

router.put(
  "/product/update/:id",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/product/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);

module.exports = router;