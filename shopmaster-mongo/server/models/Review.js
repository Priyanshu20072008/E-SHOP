import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true, index: true },
  user:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  rating:  { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, trim: true }
}, { timestamps: true });

reviewSchema.index({ product: 1, user: 1 }, { unique: true }); // one review per user per product
export default mongoose.model("Review", reviewSchema);
