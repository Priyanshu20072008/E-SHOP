import express from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import {
  applySeller,
  getSellerProfile,
  updateSellerProfile,
  getSellerOrders
} from "../controllers/seller.controller.js";

const router = express.Router();

router.post("/apply", auth, requireRole("buyer"), applySeller);
router.get("/me", auth, requireRole("seller"), getSellerProfile);
router.patch("/me", auth, requireRole("seller"), updateSellerProfile);
router.get("/orders", auth, requireRole("seller"), getSellerOrders);

export default router;
