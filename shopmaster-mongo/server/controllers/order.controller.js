// inside createOrder:
const session = await mongoose.startSession();
session.startTransaction();
try {
  // lock & check stock
  for (const item of req.body.items) {
    const p = await Product.findById(item.product).session(session).select("stock price title images seller");
    if (!p || p.stock < item.qty) throw new Error("Out of stock");
    p.stock -= item.qty;
    await p.save({ session });
    // clone data into order line
    item.price = p.price; item.title = p.title; item.seller = p.seller; item.image = p.images?.[0]?.url;
  }
  const subtotal = req.body.items.reduce((s,i)=> s + i.price * i.qty, 0);
  const order = await Order.create([{ buyer: req.user.id, items: req.body.items, subtotal,
    payment: { method: req.body.payment?.method || "mock", status: "paid", txnId: "MOCK-"+Date.now() },
    shippingAddress: req.body.shippingAddress
  }], { session });

  await session.commitTransaction();
  res.status(201).json(order[0]);
} catch (e) {
  await session.abortTransaction();
  res.status(400).json({ message: e.message });
} finally { session.endSession(); }
