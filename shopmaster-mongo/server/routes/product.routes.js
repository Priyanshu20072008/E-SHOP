import express from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller.js";

const router = express.Router();

// Public routes
router.get("/", getProducts);           // search/filter products
router.get("/:id", getProductById);     // single product detail

// Seller-only routes
router.post("/", auth, requireRole("seller"), createProduct);
router.patch("/:id", auth, requireRole("seller"), updateProduct);
router.delete("/:id", auth, requireRole("seller"), deleteProduct);

export default router;
