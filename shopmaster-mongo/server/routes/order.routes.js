import express from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus
} from "../controllers/order.controller.js";

const router = express.Router();

// Buyer routes
router.post("/", auth, requireRole("buyer"), createOrder);
router.get("/my", auth, requireRole("buyer"), getMyOrders);
router.get("/:id", auth, requireRole("buyer", "seller", "admin"), getOrderById);

// Seller/Admin routes
router.patch("/:id/status", auth, requireRole("seller", "admin"), updateOrderStatus);

export default router;
