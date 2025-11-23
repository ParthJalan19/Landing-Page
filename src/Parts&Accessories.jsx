function PartsAndAccessories() {
  const categories = [
    {
      id: 1,
      name: "Engine Parts",
      items: ["Air Filters", "Oil Filters", "Spark Plugs", "Gaskets", "Chain & Sprockets"]
    },
    {
      id: 2,
      name: "Body Parts",
      items: ["Fairings", "Windshields", "Mirrors", "Seats", "Tank Pads"]
    },
    {
      id: 3,
      name: "Performance Parts",
      items: ["Exhaust Systems", "ECU Tuning", "Air Intakes", "Brake Pads", "Suspension Kits"]
    },
    {
      id: 4,
      name: "Accessories",
      items: ["Luggage Systems", "Phone Mounts", "LED Lights", "Alarm Systems", "GPS Navigation"]
    },
    {
      id: 5,
      name: "Maintenance",
      items: ["Engine Oil", "Brake Fluid", "Coolant", "Lubricants", "Cleaning Products"]
    },
    {
      id: 6,
      name: "Safety Gear",
      items: ["Helmets", "Gloves", "Boots", "Protective Gear", "Reflective Vests"]
    }
  ];

  return (
    <div className="parts-container">
      <div className="page-header">
        <h1>PARTS & ACCESSORIES</h1>
        <p>Genuine Kawasaki parts and premium accessories for your motorcycle</p>
      </div>

      <div className="parts-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <h3>{category.name}</h3>
            <ul className="parts-list">
              {category.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <button className="explore-btn">Explore {category.name}</button>
          </div>
        ))}
      </div>

      <section className="genuine-parts">
        <h2>Why Choose Genuine Kawasaki Parts?</h2>
        <div className="benefits-grid">
          <div className="benefit">
            <h4>✓ Quality Assurance</h4>
            <p>Manufactured to exact specifications for optimal performance</p>
          </div>
          <div className="benefit">
            <h4>✓ Warranty Coverage</h4>
            <p>Full warranty protection when installed by authorized dealers</p>
          </div>
          <div className="benefit">
            <h4>✓ Perfect Fit</h4>
            <p>Designed specifically for your Kawasaki motorcycle</p>
          </div>
          <div className="benefit">
            <h4>✓ Expert Support</h4>
            <p>Get assistance from trained Kawasaki technicians</p>
          </div>
        </div>
      </section>

      <section className="find-dealer">
        <h2>Find a Dealer</h2>
        <p>Visit your nearest authorized Kawasaki dealer for parts and accessories</p>
        <button className="primary-btn">Locate Dealer</button>
      </section>
    </div>
  );
}

export default PartsAndAccessories;
