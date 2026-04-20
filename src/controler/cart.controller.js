// src/controller/cart.controller.js
const Cart = require("../model/cart.model.js");

// ➕ ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { userId, product } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "UserId is required",
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [product],
      });
    } else {
      const index = cart.items.findIndex(
        (item) => item.productId === product.productId
      );

      if (index > -1) {
        cart.items[index].quantity += product.quantity;
      } else {
        cart.items.push(product);
      }
    }

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({
      message: "Cart error",
      error: err.message,
    });
  }
};

// 📦 GET CART
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId });

    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔄 UPDATE
const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const cart = await Cart.findOne({ userId });

    cart.items = cart.items.map((item) =>
      item.productId === productId
        ? { ...item.toObject(), quantity }
        : item
    );

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ REMOVE
const removeItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });

    cart.items = cart.items.filter(
      (item) => item.productId !== productId
    );

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
};