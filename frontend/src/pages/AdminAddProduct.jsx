import { useState } from "react";
import "../styles/AdminAddProduct.css";

function AdminAddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    image: "",
    material: "",
    usage: "",
    type: "",
    order: "Bulk Orders",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const productData = {
        name: formData.name,
        category: formData.category,
        description: formData.description,
        image: formData.image,
        specifications: {
          material: formData.material,
          usage: formData.usage,
          type: formData.type,
          order: formData.order,
        },
      };

      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Product added successfully!");

        setFormData({
          name: "",
          category: "",
          description: "",
          image: "",
          material: "",
          usage: "",
          type: "",
          order: "Bulk Orders",
        });
      } else {
        setMessage(data.message || "Failed to add product");
      }
    } catch (error) {
      setMessage("Unable to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <h1>Add New Product</h1>
      <p>Enter the product details below.</p>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Yarn">Yarn</option>
          <option value="Raw Material">Raw Material</option>
          <option value="Fibres">Fibres</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter product description"
          required
        />

        <label>Image Path</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="/products/cotton-yarn.jpg"
          required
        />

        <h3>Product Specifications</h3>

        <label>Material</label>
        <input
          type="text"
          name="material"
          value={formData.material}
          onChange={handleChange}
          placeholder="100% Cotton"
          required
        />

        <label>Usage</label>
        <input
          type="text"
          name="usage"
          value={formData.usage}
          onChange={handleChange}
          placeholder="Textile Manufacturing"
          required
        />

        <label>Product Type</label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          placeholder="Cotton Yarn"
          required
        />

        <label>Order Information</label>
        <input
          type="text"
          name="order"
          value={formData.order}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding Product..." : "Add Product"}
        </button>

        {message && <p className="product-form-message">{message}</p>}
      </form>
    </div>
  );
}

export default AdminAddProduct;
