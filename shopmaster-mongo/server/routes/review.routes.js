import express from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import {
  addReview,
  getProductReviews
} from "../controllers/review.controller.js";

const router = express.Router();

// Public - get reviews for a product
router.get("/:productId", getProductReviews);

// Buyer - add review (after delivery)
router.post("/:productId", auth, requireRole("buyer"), addReview);

export default router;
