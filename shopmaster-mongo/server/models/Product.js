import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller", required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  images: [{ url: String, alt: String }],
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", index: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0 },
  sku: { type: String, required: true, unique: true, uppercase: true },
  isActive: { type: Boolean, default: true },
  avgRating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 }
}, { timestamps: true });

productSchema.index({ title: "text", description: "text" }); // search
export default mongoose.model("Product", productSchema);
