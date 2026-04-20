const Product = require("../model/product.model.js");
const cloudinary = require("../config/cloudinary.js");

// ✅ CREATE PRODUCT
const registerProduct = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const result = await cloudinary.uploader.upload(req.file.path);

    const product = await Product.create({
      name: req.body.name,
      price: req.body.price,
      brand: req.body.brand,
      category: req.body.category,
      description: req.body.description,
      qty:req.body.qty,
      image: result.secure_url,
    });

    res.status(201).json({
      message: "✅ Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error creating product",
      error: error.message,
    });
  }
};

// ✅ GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "✅ All products fetched",
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error fetching products",
      error: error.message,
    });
  }
};

// ✅ GET SINGLE PRODUCT
const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "❌ Product not found",
      });
    }

    res.status(200).json({
      message: "✅ Product fetched successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error fetching product",
      error: error.message,
    });
  }
};

// ✅ UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    let updateData = {};

    if (req.body.name) updateData.name = req.body.name;
    if (req.body.price) updateData.price = req.body.price;
    if (req.body.brand) updateData.brand = req.body.brand;
    if (req.body.category) updateData.category = req.body.category;
    if (req.body.qty) updateData.qty = req.body.qty;
    if (req.body.description)
      updateData.description = req.body.description;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      updateData.image = result.secure_url;
    }

    const product = await Product.findByIdAndUpdate(
      productId,
      updateData,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "❌ Product not found",
      });
    }

    res.status(200).json({
      message: "✅ Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error updating product",
      error: error.message,
    });
  }
};

// ✅ DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findByIdAndDelete(productId);

    if (!product) {
      return res.status(404).json({
        message: "❌ Product not found",
      });
    }

    res.status(200).json({
      message: "✅ Product deleted successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error deleting product",
      error: error.message,
    });
  }
};

module.exports = {
  registerProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};