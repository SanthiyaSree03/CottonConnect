import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const navigate = useNavigate();

  // Fetch products
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        setError("Failed to load products");
      }
    } catch (err) {
      setError("Unable to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) {
      return;
    }

    setMessage("");
    setDeletingId(id);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setProducts((previousProducts) =>
          previousProducts.filter((product) => product._id !== id),
        );

        setMessage("Product deleted successfully!");
      } else {
        setMessage(data.message || "Failed to delete product");
      }
    } catch (error) {
      setMessage("Unable to connect to backend");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="admin-products">
      <h1>Product Management</h1>

      <p>Total Products: {products.length}</p>

      {message && <p>{message}</p>}

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products found. Add your first product!</p>
      )}

      <div className="admin-product-list">
        {products.map((product) => (
          <div className="admin-product-card" key={product._id}>
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div className="admin-product-details">
              <h3>{product.name}</h3>

              <p>
                <strong>Category:</strong> {product.category}
              </p>

              <p>{product.description}</p>

              <h4>Specifications</h4>

              <p>
                <strong>Material:</strong> {product.specifications.material}
              </p>

              <p>
                <strong>Usage:</strong> {product.specifications.usage}
              </p>

              <p>
                <strong>Type:</strong> {product.specifications.type}
              </p>

              <p>
                <strong>Order:</strong> {product.specifications.order}
              </p>

              <div className="admin-product-actions">
                <button
                  onClick={() =>
                    navigate(`/admin/products/edit/${product._id}`)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product._id)}
                  disabled={deletingId === product._id}
                >
                  {deletingId === product._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProducts;
