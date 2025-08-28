import Review from "../models/Review.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Add a review
export const addReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;

    // Check if buyer purchased & product delivered
    const deliveredOrder = await Order.findOne({
      buyer: req.user.id,
      status: "delivered",
      "items.product": productId
    });

    if (!deliveredOrder) {
      return res.status(400).json({ message: "You can only review after delivery" });
    }

    // Create or update review
    const review = await Review.findOneAndUpdate(
      { product: productId, user: req.user.id },
      { rating, comment },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    // Update product average rating
    const stats = await Review.aggregate([
      { $match: { product: review.product } },
      { $group: { _id: "$product", avgRating: { $avg: "$rating" }, numReviews: { $sum: 1 } } }
    ]);

    if (stats.length > 0) {
      await Product.findByIdAndUpdate(productId, {
        avgRating: stats[0].avgRating,
        numReviews: stats[0].numReviews
      });
    }

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get reviews for a product
export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
