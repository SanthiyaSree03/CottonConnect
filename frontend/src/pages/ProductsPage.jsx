import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Yarn", "Raw Material", "Fibres"];

  // Fetch products from backend
  useEffect(() => {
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
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and category filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <section className="catalogue-page">
        <div className="catalogue-header">
          <p className="section-label">OUR PRODUCTS</p>
          <h1>Our Cotton Products</h1>
          <p>
            Explore our quality cotton products for textile manufacturing and
            bulk business requirements.
          </p>
        </div>

        <div className="catalogue-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="no-products">
            <h3>Loading products...</h3>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="no-products">
            <h3>{error}</h3>
            <p>Please try again later.</p>
          </div>
        )}

        {/* Products */}
        {!loading && !error && (
          <div className="catalogue-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="catalogue-card" key={product._id}>
                  <div className="catalogue-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="catalogue-card-content">
                    <span className="catalogue-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <div className="catalogue-card-buttons">
                      <Link
                        to={`/products/${product._id}`}
                        className="view-details-button"
                      >
                        View Details
                      </Link>

                      <Link
                        to={`/enquiry/${product._id}`}
                        className="catalogue-enquire-button"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try searching with a different product name.</p>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default ProductsPage;
