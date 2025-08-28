import Seller from "../models/Seller.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// Get seller profile
export const getSellerProfile = async (req, res) => {
  try {
    const seller = await Seller.findOne({ user: req.user.id }).populate("user", "name email");
    if (!seller) return res.status(404).json({ message: "Seller not found" });
    res.json(seller);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update seller profile
export const updateSellerProfile = async (req, res) => {
  try {
    const seller = await Seller.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true }
    );
    if (!seller) return res.status(404).json({ message: "Seller not found" });
    res.json({ message: "Profile updated", seller });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new product
export const addProduct = async (req, res) => {
  try {
    const seller = await Seller.findOne({ user: req.user.id, approvalStatus: "approved" });
    if (!seller) return res.status(403).json({ message: "Seller not approved yet" });

    const product = await Product.create({
      ...req.body,
      seller: seller._id
    });

    res.status(201).json({ message: "Product added", product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, seller: req.user.sellerId },
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      seller: req.user.sellerId
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View seller's orders
export const getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ "items.seller": req.user.sellerId })
      .populate("buyer", "name email")
      .populate("items.product", "name price");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
