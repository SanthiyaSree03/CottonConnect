import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();

        if (data.success) {
          const selectedProduct = data.products.find((item) => item._id === id);

          if (selectedProduct) {
            setProduct(selectedProduct);
          } else {
            setError("Product Not Found");
          }
        } else {
          setError("Failed to load product");
        }
      } catch (err) {
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <>
      <Navbar />

      {/* Loading */}
      {loading && (
        <div className="product-not-found">
          <h2>Loading Product...</h2>
        </div>
      )}

      {/* Error or Product Not Found */}
      {!loading && !product && (
        <div className="product-not-found">
          <h2>{error || "Product Not Found"}</h2>
          <p>The product you are looking for does not exist.</p>

          <Link to="/products" className="details-button">
            Back to Products
          </Link>
        </div>
      )}

      {/* Product Details */}
      {!loading && product && (
        <section className="product-details-container">
          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="product-details-content">
            <p className="product-category">{product.category}</p>

            <h1>{product.name}</h1>

            <p className="product-details-description">{product.description}</p>

            <h3>Product Specifications</h3>

            <div className="specifications">
              {product.specifications &&
                Object.entries(product.specifications).map(([key, value]) => (
                  <div className="specification-row" key={key}>
                    <span className="specification-label">{key}</span>

                    <span className="specification-value">{value}</span>
                  </div>
                ))}
            </div>

            <div className="product-details-buttons">
              <Link to={`/enquiry/${product._id}`} className="details-button">
                Enquire Now
              </Link>

              <Link to="/products" className="back-button">
                View Other Products
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}

export default ProductDetails;
