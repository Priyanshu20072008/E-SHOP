import mongoose from "mongoose";
const sellerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  shopName: { type: String, required: true, trim: true, index: true },
  address: String,
  approvalStatus: { type: String, enum: ["pending","approved","rejected"], default: "pending", index: true },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

export default mongoose.model("Seller", sellerSchema);
