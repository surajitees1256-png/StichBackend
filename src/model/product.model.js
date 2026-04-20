const mongoose = require("mongoose");

const products = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["Mens", "Womens", "Footwear", "Kidswear", "Makeup", "Accessories"],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
    image: {
    type: String,
    required: true,
  },
  qty:{
    type: String,
    required: true
  }
});

// ✅ Create model
const Product = mongoose.model("Product", products);

// ✅ Export model
module.exports = Product;