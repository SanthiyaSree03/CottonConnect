function Products() {
  const products = [
    {
      name: "Cotton Yarn",
      description:
        "Quality cotton yarn suitable for textile and fabric manufacturing.",
      image:
        "https://static.fibre2fashion.com/Newsresource/images/303/shutterstock-320435879_314715.jpg",
    },
    {
      name: "Raw Cotton",
      description:
        "Natural raw cotton sourced for textile processing and production.",
      image: "https://tiimg.tistatic.com/fp/1/003/807/dcs-32-cotton-915.jpg",
    },
    {
      name: "Cotton Fibres",
      description:
        "Soft cotton fibres used in spinning and textile manufacturing.",
      image:
        "https://www.jdinstitute.edu.in/wp-content/uploads/2024/03/Cotton2.webp",
    },
  ];

  return (
    <section className="products section" id="products">
      <div className="section-heading">
        <p className="section-label">OUR PRODUCTS</p>

        <h2>Explore Our Cotton Products</h2>

        <p>
          Quality materials for textile businesses and manufacturing industries.
        </p>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <a href="#contact" className="text-button">
                Enquire Now →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
