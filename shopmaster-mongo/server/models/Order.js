import mongoose from "mongoose";
const orderItem = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller", required: true },
  title: String,
  price: Number,
  qty: { type: Number, min: 1 },
  image: String
}, { _id: false });

const orderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  items: { type: [orderItem], validate: v => v.length > 0 },
  subtotal: Number,
  payment: {
    method: { type: String, enum: ["mock","cod","stripe","razorpay"], default: "mock" },
    status: { type: String, enum: ["pending","paid","failed","refunded"], default: "pending" },
    txnId: String
  },
  status: { type: String, enum: ["placed","confirmed","shipped","delivered","cancelled"], default: "placed", index: true },
  shippingAddress: {
    name: String, phone: String, line1: String, line2: String, city: String, state: String, pincode: String
  }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
