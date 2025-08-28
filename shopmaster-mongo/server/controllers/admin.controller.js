import Seller from "../models/Seller.js";
import Order from "../models/Order.js";

// Get sellers by approval status
export const getPendingSellers = async (req, res) => {
  try {
    const status = req.query.status || "pending";
    const sellers = await Seller.find({ approvalStatus: status }).populate("user", "name email");
    res.json(sellers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Approve seller
export const approveSeller = async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id);
    if (!seller) return res.status(404).json({ message: "Seller not found" });

    seller.approvalStatus = "approved";
    seller.approvedBy = req.user.id;
    await seller.save();

    res.json({ message: "Seller approved", seller });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Reject seller
export const rejectSeller = async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id);
    if (!seller) return res.status(404).json({ message: "Seller not found" });

    seller.approvalStatus = "rejected";
    seller.approvedBy = req.user.id;
    await seller.save();

    res.json({ message: "Seller rejected", seller });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Sales report by seller per day
export const getSalesReport = async (req, res) => {
  try {
    const { from, to } = req.query;
    const fromDate = new Date(from);
    const toDate = new Date(to);

    const report = await Order.aggregate([
      {
        $match: {
          "payment.status": "paid",
          createdAt: { $gte: fromDate, $lte: toDate }
        }
      },
      { $unwind: "$items" },
      {
        $group: {
          _id: {
            day: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            seller: "$items.seller"
          },
          orders: { $sum: 1 },
          revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } }
        }
      },
      { $sort: { "_id.day": 1 } }
    ]);

    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
