import Product from "../models/product.model.js";

export const getProducts = async (req, res) => {
  try {
    const {
      q,
      category,
      seller,
      minPrice,
      maxPrice,
      sort = "createdAt:desc",
      page = 1,
      limit = 12
    } = req.query;

    const filter = { isActive: true };

    if (q) filter.$text = { $search: q };
    if (category) filter.category = category;
    if (seller) filter.seller = seller;
    if (minPrice || maxPrice) {
      filter.price = {
        ...(minPrice && { $gte: +minPrice }),
        ...(maxPrice && { $lte: +maxPrice })
      };
    }

    const [sortField, sortDir] = sort.split(":");

    const products = await Product.find(filter)
      .populate("seller", "shopName")
      .populate("category", "name")
      .sort({ [sortField]: sortDir === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(+limit);

    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: err.message });
  }
};
