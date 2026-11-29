const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    specifications: {
      material: {
        type: String,
        required: true,
      },

      usage: {
        type: String,
        required: true,
      },

      type: {
        type: String,
        required: true,
      },

      order: {
        type: String,
        required: true,
      },
    },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
