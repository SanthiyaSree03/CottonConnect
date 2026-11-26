function WhyChooseUs() {
  const features = [
    {
      icon: "✓",
      title: "Quality Assurance",
      description: "We focus on maintaining quality in every product.",
    },
    {
      icon: "↗",
      title: "Reliable Supply",
      description: "Dependable supply to support your business requirements.",
    },
    {
      icon: "₹",
      title: "Competitive Pricing",
      description: "Value-focused pricing for bulk business orders.",
    },
    {
      icon: "♡",
      title: "Customer Support",
      description: "Building long-term relationships with our customers.",
    },
  ];

  return (
    <section className="why-us section" id="why-us">
      <div className="section-heading">
        <p className="section-label">WHY COTTONCONNECT</p>

        <h2>Your Trusted Cotton Business Partner</h2>

        <p>Reliable quality and service for your business needs.</p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
