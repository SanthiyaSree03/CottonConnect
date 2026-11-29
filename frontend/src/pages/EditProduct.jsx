import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/EditProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    image: "",
    material: "",
    usage: "",
    type: "",
    order: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Load existing product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();

        if (data.success) {
          const product = data.products.find((item) => item._id === id);

          if (product) {
            setFormData({
              name: product.name,
              category: product.category,
              description: product.description,
              image: product.image,
              material: product.specifications.material,
              usage: product.specifications.usage,
              type: product.specifications.type,
              order: product.specifications.order,
            });
          } else {
            setMessage("Product not found");
          }
        }
      } catch (error) {
        setMessage("Unable to connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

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

      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Product updated successfully!");

        setTimeout(() => {
          navigate("/admin/products");
        }, 1000);
      } else {
        setMessage(data.message || "Failed to update product");
      }
    } catch (error) {
      setMessage("Unable to connect to backend");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="edit-loading">Loading product...</p>;
  }

  return (
    <div className="edit-product-page">
      <h1>Edit Product</h1>
      <p>Update the product details below.</p>

      <form className="edit-product-form" onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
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
          required
        />

        <label>Image Path</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <h3>Product Specifications</h3>

        <label>Material</label>
        <input
          type="text"
          name="material"
          value={formData.material}
          onChange={handleChange}
          required
        />

        <label>Usage</label>
        <input
          type="text"
          name="usage"
          value={formData.usage}
          onChange={handleChange}
          required
        />

        <label>Product Type</label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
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

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Product"}
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={() => navigate("/admin/products")}
        >
          Cancel
        </button>

        {message && <p className="edit-message">{message}</p>}
      </form>
    </div>
  );
}

export default EditProduct;
