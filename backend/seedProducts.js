require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Cotton Yarn",
    category: "Yarn",
    description: "Quality cotton yarn for textile and fabric manufacturing.",
    image: "/products/cotton-yarn.jpg",
    specifications: {
      material: "100% Cotton",
      usage: "Textile Manufacturing",
      type: "Cotton Yarn",
      order: "Bulk Orders",
    },
  },
  {
    name: "Raw Cotton",
    category: "Raw Material",
    description: "Natural raw cotton suitable for textile processing.",
    image: "/products/raw-cotton.jpg",
    specifications: {
      material: "Natural Cotton",
      usage: "Spinning and Processing",
      type: "Raw Cotton",
      order: "Bulk Orders",
    },
  },
  {
    name: "Cotton Fibres",
    category: "Fibres",
    description: "Soft cotton fibres for textile manufacturing.",
    image: "/products/cotton-fibres.jpg",
    specifications: {
      material: "Cotton Fibre",
      usage: "Textile Production",
      type: "Cotton Fibres",
      order: "Bulk Orders",
    },
  },
  {
    name: "Combed Cotton Yarn",
    category: "Yarn",
    description: "Combed cotton yarn for quality fabric production.",
    image: "/products/combed-yarn.jpg",
    specifications: {
      material: "Combed Cotton",
      usage: "Premium Fabric Manufacturing",
      type: "Combed Yarn",
      order: "Bulk Orders",
    },
  },
  {
    name: "Carded Cotton Yarn",
    category: "Yarn",
    description: "Cotton yarn suitable for various textile applications.",
    image: "/products/carded-yarn.jpg",
    specifications: {
      material: "Carded Cotton",
      usage: "Fabric Production",
      type: "Carded Yarn",
      order: "Bulk Orders",
    },
  },
  {
    name: "Organic Cotton",
    category: "Raw Material",
    description: "Cotton material for sustainable textile production.",
    image: "/products/organic-cotton.jpg",
    specifications: {
      material: "Organic Cotton",
      usage: "Textile Manufacturing",
      type: "Organic Cotton",
      order: "Bulk Orders",
    },
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $setOnInsert: product },
        { upsert: true },
      );
    }

    console.log("Original products added successfully!");

    const allProducts = await Product.find();

    console.log("Total products in database:", allProducts.length);
  } catch (error) {
    console.log("Error adding products:", error.message);
  } finally {
    process.exit();
  }
};

seedProducts();
