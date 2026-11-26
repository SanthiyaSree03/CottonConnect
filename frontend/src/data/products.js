import cottonYarn from "../assets/products/cotton-yarn.jpg";
import rawCotton from "../assets/products/raw-cotton.jpg";
import cottonFibres from "../assets/products/cotton-fibres.jpg";
import combedYarn from "../assets/products/combed-yarn.jpg";
import cardedYarn from "../assets/products/carded-yarn.jpg";
import organicCotton from "../assets/products/organic-cotton.jpg";

const products = [
  {
    id: "cotton-yarn",
    name: "Cotton Yarn",
    category: "Yarn",
    description: "Quality cotton yarn for textile and fabric manufacturing.",
    image: cottonYarn,
    specifications: {
      material: "100% Cotton",
      usage: "Textile Manufacturing",
      type: "Cotton Yarn",
      order: "Bulk Orders",
    },
  },

  {
    id: "raw-cotton",
    name: "Raw Cotton",
    category: "Raw Material",
    description: "Natural raw cotton suitable for textile processing.",
    image: rawCotton,
    specifications: {
      material: "Natural Cotton",
      usage: "Spinning and Processing",
      type: "Raw Cotton",
      order: "Bulk Orders",
    },
  },

  {
    id: "cotton-fibres",
    name: "Cotton Fibres",
    category: "Fibres",
    description: "Soft cotton fibres for textile manufacturing.",
    image: cottonFibres,
    specifications: {
      material: "Cotton Fibre",
      usage: "Textile Production",
      type: "Cotton Fibres",
      order: "Bulk Orders",
    },
  },

  {
    id: "combed-yarn",
    name: "Combed Cotton Yarn",
    category: "Yarn",
    description: "Combed cotton yarn for quality fabric production.",
    image: combedYarn,
    specifications: {
      material: "Combed Cotton",
      usage: "Premium Fabric Manufacturing",
      type: "Combed Yarn",
      order: "Bulk Orders",
    },
  },

  {
    id: "carded-yarn",
    name: "Carded Cotton Yarn",
    category: "Yarn",
    description: "Cotton yarn suitable for various textile applications.",
    image: cardedYarn,
    specifications: {
      material: "Carded Cotton",
      usage: "Fabric Production",
      type: "Carded Yarn",
      order: "Bulk Orders",
    },
  },

  {
    id: "organic-cotton",
    name: "Organic Cotton",
    category: "Raw Material",
    description: "Cotton material for sustainable textile production.",
    image: organicCotton,
    specifications: {
      material: "Organic Cotton",
      usage: "Textile Manufacturing",
      type: "Organic Cotton",
      order: "Bulk Orders",
    },
  },
];

export default products;
