const Product = require("../models/Product");

// Add Product
exports.addProduct = async (req, res) => {
  try {
    const { name, description, quantity, categories } = req.body;

    const existing = await Product.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Product name must be unique" });
    }

    const product = new Product({
      name,
      description,
      quantity,
      categories,
    });

    await product.save();

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Products with Pagination + Filters
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 5, search = "", categories } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (categories) {
      const categoryArray = categories.split(",");

      query.categories = {
        $in: categoryArray,
      };
    }

    const products = await Product.find(query)
      .populate("categories")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
