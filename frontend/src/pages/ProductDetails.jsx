import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="product-not-found">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist.</p>

          <Link to="/products" className="details-button">
            Back to Products
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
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
            <Link to={`/enquiry/${product.id}`} className="details-button">
              Enquire Now
            </Link>

            <Link to="/products" className="back-button">
              View Other Products
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProductDetails;
