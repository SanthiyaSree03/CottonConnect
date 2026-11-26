import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import products from "../data/products";

function EnquiryPage() {
  const { id } = useParams();

  const product = products.find((item) => String(item.id) === String(id));

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    quantity: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="enquiry-container">
          <h2>Product not found</h2>
          <Link to="/products">Back to Products</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="enquiry-container">
        <div className="enquiry-heading">
          <p className="section-label">BULK ORDER ENQUIRY</p>
          <h1>Request a Quote</h1>
          <p>Contact us for pricing, availability and bulk orders.</p>
        </div>

        <div className="enquiry-product">
          <img src={product.image} alt={product.name} />

          <div>
            <p>Enquiry for</p>
            <h3>{product.name}</h3>
            <span>{product.category}</span>
          </div>
        </div>

        {submitted ? (
          <div className="success-message">
            <h2>Enquiry Submitted Successfully!</h2>
            <p>
              Thank you, {formData.name}. Your enquiry for {product.name} has
              been recorded.
            </p>
            <p>Our team will contact you soon.</p>

            <Link to="/products" className="enquiry-button">
              Browse Products
            </Link>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Required Quantity *</label>
                <input
                  type="text"
                  name="quantity"
                  placeholder="Example: 500 kg"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Product</label>
                <input type="text" value={product.name} readOnly />
              </div>
            </div>

            <div className="form-group">
              <label>Additional Requirements</label>
              <textarea
                name="message"
                placeholder="Tell us about your requirements..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="enquiry-button">
              Submit Enquiry
            </button>
          </form>
        )}
      </div>

      <Footer />
    </>
  );
}

export default EnquiryPage;
