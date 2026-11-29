import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function EnquiryPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [productLoading, setProductLoading] = useState(true);
  const [productError, setProductError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    quantity: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Fetch selected product from MongoDB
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
            setProductError("Product Not Found");
          }
        } else {
          setProductError("Failed to load product");
        }
      } catch (error) {
        setProductError("Unable to connect to server");
      } finally {
        setProductLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Handle form changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitError("");
  }

  // Submit enquiry
  async function handleSubmit(e) {
    e.preventDefault();

    if (!product) {
      setSubmitError("Product information is not available.");
      return;
    }

    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[a-zA-Z\s'-]+$/.test(formData.name.trim())) {
      newErrors.name = "Enter a valid name";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    // Quantity validation
    if (!formData.quantity.trim()) {
      newErrors.quantity = "Quantity is required";
    } else if (!/^\d+$/.test(formData.quantity.trim())) {
      newErrors.quantity = "Quantity must contain only numbers";
    } else if (Number(formData.quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than zero";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Send enquiry to backend
    setLoading(true);
    setSubmitError("");

    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          product: product.name,
          quantity: Number(formData.quantity),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit enquiry");
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error.message || "Unable to connect to the server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      {/* Product Loading */}
      {productLoading && (
        <div className="enquiry-container">
          <h2>Loading Product...</h2>
        </div>
      )}

      {/* Product Not Found */}
      {!productLoading && !product && (
        <div className="enquiry-container">
          <h2>{productError || "Product Not Found"}</h2>

          <p>The product you are looking for does not exist.</p>

          <Link to="/products">Back to Products</Link>
        </div>
      )}

      {/* Enquiry Form */}
      {!productLoading && product && (
        <div className="enquiry-container">
          <h1 className="enquiry-heading">Bulk Enquiry</h1>

          <div className="enquiry-product">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div>
              <p>{product.category}</p>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
            </div>
          </div>

          {submitted ? (
            <div className="success-message">
              <h2>Enquiry Submitted Successfully!</h2>

              <p>Thank you for contacting CottonConnect.</p>

              <p>
                <strong>Product:</strong> {product.name}
              </p>

              <p>
                <strong>Requested Quantity:</strong> {formData.quantity}
              </p>

              <p>Our team will contact you soon.</p>

              <Link to="/products" className="details-button">
                View Other Products
              </Link>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label>Customer Name *</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-invalid={!!errors.name}
                  />

                  {errors.name && (
                    <p className="error-message">{errors.name}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>Company Name</label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter company name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    aria-invalid={!!errors.email}
                  />

                  {errors.email && (
                    <p className="error-message">{errors.email}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    aria-invalid={!!errors.phone}
                  />

                  {errors.phone && (
                    <p className="error-message">{errors.phone}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>Required Quantity *</label>

                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter required quantity"
                    aria-invalid={!!errors.quantity}
                  />

                  {errors.quantity && (
                    <p className="error-message">{errors.quantity}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>Additional Message</label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter additional requirements"
                    rows="4"
                  />
                </div>
              </div>

              {submitError && <p className="error-message">{submitError}</p>}

              <button
                type="submit"
                className="enquiry-button"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          )}
        </div>
      )}

      <Footer />
    </>
  );
}

export default EnquiryPage;
