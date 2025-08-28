import express from "express";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import {
  getPendingSellers,
  approveSeller,
  rejectSeller,
  getSalesReport
} from "../controllers/admin.controller.js";

const router = express.Router();

router.use(auth, requireRole("admin")); // all admin routes are protected

router.get("/sellers", getPendingSellers);
router.patch("/sellers/:id/approve", approveSeller);
router.patch("/sellers/:id/reject", rejectSeller);

router.get("/reports/sales", getSalesReport);

export default router;
export const getSalesReport = async (req, res) => {
  const { from, to } = req.query;
  try {
    const report = await Order.aggregate([ /* your pipeline */ ]);
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};