const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const verifyToken = require("../middleware/authMiddleware");
// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
});
// Add a new product
router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, category, description, image, specifications } = req.body;

    if (
      !name ||
      !category ||
      !description ||
      !image ||
      !specifications ||
      !specifications.material ||
      !specifications.usage ||
      !specifications.type ||
      !specifications.order
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all product details",
      });
    }

    const product = await Product.create({
      name,
      category,
      description,
      image,
      specifications,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add product",
    });
  }
});
// Update product
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { name, category, description, image, specifications } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        category,
        description,
        image,
        specifications,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
});
// Delete product
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
});
module.exports = router;
