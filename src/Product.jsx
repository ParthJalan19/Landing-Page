import { useState } from "react";

function Product() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedBike, setSelectedBike] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteBike, setQuoteBike] = useState(null);
  const [quoteFormData, setQuoteFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: ""
  });
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const getBikeImage = (bikeName) => {
    const imageMap = {
      "Ninja ZX-10R": "/zx10r.webp",
      "Ninja 650": "/ninja650.jpeg",
      "Ninja 500": "/ninja500.avif",
      "Ninja 300": "/ninja500.avif",
      "Z1100": "/versys1100.jpeg",
      "Z900": "/versys1100.jpeg",
      "VERSYS 1100": "/versys1100.jpeg",
      "VERSYS-X 300": "/versys1100.jpeg",
      "KLX230": "/klx230.jpeg",
      "ELIMINATOR": "/ninja650.jpeg",
      "W175 STREET": "/klx230.jpeg",
      "Ninja 1100SX": "/versys1100.jpeg"
    };
    return imageMap[bikeName] || "/versys1100.jpeg";
  };

  const motorcycles = [
    {
      id: 1,
      name: "Ninja ZX-10R",
      year: "2026",
      category: "Super Sport",
      description: "The ultimate track weapon with championship-winning performance",
      specs: "998cc, 203 HP",
      fullDescription: "The Ninja ZX-10R is Kawasaki's flagship supersport motorcycle, designed for the track and refined for the street. With its powerful 998cc inline-four engine producing 203 horsepower, advanced electronics package, and race-bred chassis, it delivers championship-winning performance.",
      features: ["Kawasaki Traction Control (KTRC)", "Power Modes", "Quick Shifter", "Launch Control", "Cornering ABS", "LED Lighting"],
      price: "Starting from ₹16,99,000"
    },
    {
      id: 2,
      name: "Ninja 650",
      year: "2025",
      category: "Sport",
      description: "Perfect balance of performance and everyday usability",
      specs: "649cc, 68 HP",
      fullDescription: "The Ninja 650 strikes the perfect balance between sporty performance and everyday practicality. Its parallel-twin engine delivers smooth power delivery, making it ideal for both city commuting and weekend rides.",
      features: ["Digital Instrumentation", "ABS", "Adjustable Front Suspension", "LED Headlight", "Comfortable Ergonomics"],
      price: "Starting from ₹6,99,000"
    },
    {
      id: 3,
      name: "Ninja 500",
      year: "2025",
      category: "Sport",
      description: "Make your statement with aggressive styling and performance",
      specs: "451cc, 45 HP",
      fullDescription: "The Ninja 500 combines aggressive styling with accessible performance. Perfect for riders looking to step up from smaller displacement bikes while maintaining excellent fuel efficiency and maneuverability.",
      features: ["Aggressive Styling", "Digital Display", "ABS", "LED Lighting", "Sporty Ergonomics"],
      price: "Starting from ₹5,49,000"
    },
    {
      id: 4,
      name: "Ninja 300",
      year: "2025",
      category: "Sport",
      description: "Legendary performance in a compact package",
      specs: "296cc, 39 HP",
      fullDescription: "The Ninja 300 is the perfect entry point into the world of sportbikes. With its lightweight chassis and responsive engine, it offers an exhilarating riding experience for both beginners and experienced riders.",
      features: ["Lightweight Chassis", "Digital Display", "ABS", "Sporty Styling", "Fuel Efficient"],
      price: "Starting from ₹3,49,000"
    },
    {
      id: 5,
      name: "Z1100",
      year: "2026",
      category: "Naked",
      description: "SUGOMI AWAKENS - Raw power and aggressive styling",
      specs: "1100cc, 147 HP",
      fullDescription: "The Z1100 embodies the SUGOMI design philosophy with its aggressive, predatory stance. This naked sportbike delivers raw power and thrilling performance with its powerful 1100cc engine.",
      features: ["SUGOMI Design", "TFT Display", "Riding Modes", "Traction Control", "Cornering ABS", "LED Lighting"],
      price: "Starting from ₹12,99,000"
    },
    {
      id: 6,
      name: "Z900",
      year: "2026",
      category: "Naked",
      description: "The ultimate naked sportbike experience",
      specs: "948cc, 125 HP",
      fullDescription: "The Z900 delivers the ultimate naked sportbike experience with its powerful 948cc inline-four engine and aggressive styling. It's designed for riders who want uncompromising performance.",
      features: ["TFT Display", "Riding Modes", "Traction Control", "ABS", "LED Lighting", "Sporty Ergonomics"],
      price: "Starting from ₹9,99,000"
    },
    {
      id: 7,
      name: "VERSYS 1100",
      year: "2026",
      category: "Adventure",
      description: "Adventure touring with powerful performance",
      specs: "1043cc, 100 HP",
      fullDescription: "The VERSYS 1100 is designed for adventure touring with its powerful engine, comfortable ergonomics, and advanced electronics. It's ready to take you on long journeys with confidence.",
      features: ["Adventure Styling", "TFT Display", "Riding Modes", "Traction Control", "ABS", "Adjustable Windscreen"],
      price: "Starting from ₹11,99,000"
    },
    {
      id: 8,
      name: "VERSYS-X 300",
      year: "2026",
      category: "Adventure",
      description: "Your ticket to adventure, compact and capable",
      specs: "296cc, 39 HP",
      fullDescription: "The VERSYS-X 300 is your ticket to adventure. Compact and capable, it's perfect for exploring both city streets and country roads with its versatile design and efficient engine.",
      features: ["Adventure Styling", "Digital Display", "ABS", "Lightweight", "Fuel Efficient", "Comfortable Seating"],
      price: "Starting from ₹4,99,000"
    },
    {
      id: 9,
      name: "KLX230",
      year: "2026",
      category: "Dual Sport",
      description: "Get out and play - versatile off-road capability",
      specs: "233cc, 19 HP",
      fullDescription: "The KLX230 is designed to get you out and play. With its versatile dual-sport design, it's equally at home on city streets and off-road trails, making every ride an adventure.",
      features: ["Dual Sport Design", "Digital Display", "Long Travel Suspension", "Lightweight", "Off-Road Capable", "Fuel Efficient"],
      price: "Starting from ₹2,99,000"
    },
    {
      id: 10,
      name: "ELIMINATOR",
      year: "2025",
      category: "Cruiser",
      description: "Just ride - classic cruiser styling",
      specs: "451cc, 45 HP",
      fullDescription: "The ELIMINATOR brings classic cruiser styling with modern reliability. With its laid-back riding position and smooth power delivery, it's perfect for relaxed cruising and city riding.",
      features: ["Cruiser Styling", "Digital Display", "ABS", "Comfortable Seating", "Classic Design", "Smooth Power Delivery"],
      price: "Starting from ₹5,99,000"
    },
    {
      id: 11,
      name: "W175 STREET",
      year: "2024",
      category: "Classic",
      description: "The original icon - retro styling meets modern reliability",
      specs: "177cc, 13 HP",
      fullDescription: "The W175 STREET is the original icon reborn. With its retro styling and modern reliability, it captures the essence of classic motorcycling while offering contemporary performance and features.",
      features: ["Retro Styling", "Classic Design", "Fuel Efficient", "Reliable Engine", "Vintage Appeal", "Modern Reliability"],
      price: "Starting from ₹1,99,000"
    },
    {
      id: 12,
      name: "Ninja 1100SX",
      year: "2025",
      category: "Sport Touring",
      description: "Performance to take you further",
      specs: "1043cc, 100 HP",
      fullDescription: "The Ninja 1100SX combines sportbike performance with touring comfort. With its powerful engine, advanced electronics, and comfortable ergonomics, it's designed to take you further in style.",
      features: ["Sport Touring Design", "TFT Display", "Riding Modes", "Traction Control", "ABS", "Adjustable Windscreen"],
      price: "Starting from ₹13,99,000"
    }
  ];

  const categories = ["All", "Sport", "Naked", "Adventure", "Cruiser", "Dual Sport", "Super Sport", "Classic", "Sport Touring"];

  const handleFilterClick = (category) => {
    setActiveFilter(category);
  };

  const getFilteredMotorcycles = () => {
    if (activeFilter === "All") {
      return motorcycles;
    }
    return motorcycles.filter(bike => bike.category === activeFilter);
  };

  const handleViewDetails = (bike) => {
    setSelectedBike(bike);
    setShowDetails(true);
  };

  const handleRequestQuote = (bike) => {
    setQuoteBike(bike);
    setShowQuoteForm(true);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setShowNotification(true);
    setNotificationMessage(`Quote request submitted for ${quoteBike.name}! We'll contact you soon.`);
    setQuoteFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      message: ""
    });
    setTimeout(() => {
      setShowQuoteForm(false);
      setShowNotification(false);
      setQuoteBike(null);
    }, 2000);
  };

  const handleInputChange = (e) => {
    setQuoteFormData({
      ...quoteFormData,
      [e.target.name]: e.target.value
    });
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedBike(null);
  };

  const closeQuoteForm = () => {
    setShowQuoteForm(false);
    setQuoteBike(null);
    setQuoteFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      message: ""
    });
  };

  const filteredMotorcycles = getFilteredMotorcycles();

  return (
    <div className="product-container">
      <div className="page-header">
        <h1>MOTORCYCLES</h1>
        <p>Discover our complete range of motorcycles</p>
      </div>

      <div className="filter-section">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeFilter === category ? "active" : ""}`}
            onClick={() => handleFilterClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="motorcycles-grid">
        {filteredMotorcycles.map((bike) => (
          <div key={bike.id} className="motorcycle-card">
            <div className="motorcycle-image">
              <img 
                src={getBikeImage(bike.name)} 
                alt={bike.name} 
              />
              <span className="year-badge">{bike.year}</span>
            </div>
            <div className="motorcycle-info">
              <span className="category">{bike.category}</span>
              <h3>{bike.name}</h3>
              <p className="specs">{bike.specs}</p>
              <p className="description">{bike.description}</p>
              <div className="motorcycle-actions">
                <button 
                  className="primary-btn"
                  onClick={() => handleViewDetails(bike)}
                >
                  View Details
                </button>
                <button 
                  className="secondary-btn"
                  onClick={() => handleRequestQuote(bike)}
                >
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMotorcycles.length === 0 && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#666" }}>
          <p>No motorcycles found in this category.</p>
        </div>
      )}

      {showNotification && (
        <div className="notification">
          <p>✓ {notificationMessage}</p>
        </div>
      )}

      {showDetails && selectedBike && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails}>×</button>
            <div className="modal-image">
              <img src={getBikeImage(selectedBike.name)} alt={selectedBike.name} />
            </div>
            <div className="modal-info">
              <h2>{selectedBike.name}</h2>
              <p className="modal-category">Category: {selectedBike.category}</p>
              <p className="modal-price">{selectedBike.price}</p>
              <p className="modal-specs"><strong>Specifications:</strong> {selectedBike.specs}</p>
              <p className="modal-description">{selectedBike.fullDescription}</p>
              <div className="modal-features">
                <strong>Key Features:</strong>
                <ul>
                  {selectedBike.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-actions">
                <button 
                  className="primary-btn"
                  onClick={() => {
                    closeDetails();
                    handleRequestQuote(selectedBike);
                  }}
                >
                  Request Quote
                </button>
                <button className="secondary-btn" onClick={closeDetails}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showQuoteForm && quoteBike && (
        <div className="modal-overlay" onClick={closeQuoteForm}>
          <div className="quote-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeQuoteForm}>×</button>
            <div className="quote-form-header">
              <h2>Request Quote</h2>
              <p>Get pricing information for <strong>{quoteBike.name}</strong></p>
            </div>
            <form className="quote-form" onSubmit={handleQuoteSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={quoteFormData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={quoteFormData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={quoteFormData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={quoteFormData.city}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your city"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={quoteFormData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Any additional information or questions..."
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="primary-btn">Submit Request</button>
                <button type="button" className="secondary-btn" onClick={closeQuoteForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
