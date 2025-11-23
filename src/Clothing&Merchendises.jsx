import { useState } from "react";

function ClothingAndMerchendises() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [cart, setCart] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  const merchandise = [
    {
      id: 1,
      name: "Kawasaki Racing Jacket",
      category: "Apparel",
      price: "₹8,999",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop",
      description: "Premium racing jacket with authentic Kawasaki branding. Made with high-quality materials for comfort and durability.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Green", "White"]
    },
    {
      id: 2,
      name: "Ninja T-Shirt",
      category: "Apparel",
      price: "₹1,999",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
      description: "Comfortable cotton t-shirt featuring the iconic Ninja logo. Perfect for casual wear.",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "White", "Gray"]
    },
    {
      id: 3,
      name: "Kawasaki Cap",
      category: "Accessories",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=600&fit=crop",
      description: "Stylish cap with embroidered Kawasaki logo. Adjustable strap for perfect fit.",
      sizes: ["One Size"],
      colors: ["Black", "Green", "White"]
    },
    {
      id: 4,
      name: "Kawasaki Bottle",
      category: "Accessories",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
      description: "Durable metal keychain with Kawasaki logo. Perfect accessory for your keys.",
      sizes: ["One Size"],
      colors: ["Silver", "Black"]
    },
    {
      id: 5,
      name: "Racing Shoes",
      category: "Apparel",
      price: "₹3,999",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
      description: "Professional racing gloves with enhanced grip and protection. Ideal for track days.",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "Black/Green"]
    },
    {
      id: 6,
      name: "Kawasaki Backpack",
      category: "Accessories",
      price: "₹4,999",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
      description: "Spacious backpack with multiple compartments. Features Kawasaki branding and water-resistant material.",
      sizes: ["One Size"],
      colors: ["Black", "Green"]
    },
    {
      id: 7,
      name: "Ninja Hoodie",
      category: "Apparel",
      price: "₹3,499",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=600&h=600&fit=crop",
      description: "Warm and comfortable hoodie with Ninja graphics. Perfect for cooler weather.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Gray", "Green"]
    },
    {
      id: 8,
      name: "Kawasaki Mug",
      category: "Accessories",
      price: "₹799",
      image: "https://images.unsplash.com/photo-1514228742587-6b155be3f8e2?w=600&h=600&fit=crop",
      description: "Ceramic mug with Kawasaki logo. Microwave and dishwasher safe.",
      sizes: ["One Size"],
      colors: ["White", "Black"]
    }
  ];

  const categories = ["All", "Apparel", "Accessories", "Racing Gear"];

  const filteredMerchandise = activeCategory === "All" 
    ? merchandise 
    : merchandise.filter(item => item.category === activeCategory);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleAddToCart = (item) => {
    setCart([...cart, item]);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedItem(null);
  };

  return (
    <div className="clothing-container">
      <div className="page-header">
        <h1>CLOTHING & MERCHANDISE</h1>
        <p>Show your passion for Kawasaki with our official merchandise</p>
      </div>

      <div className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={`tab-btn ${activeCategory === category ? "active" : ""}`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="merchandise-grid">
        {filteredMerchandise.map((item) => (
          <div key={item.id} className="merchandise-card">
            <div className="merchandise-image">
              <img src={item.image} alt={item.name} />
              <span className="category-badge">{item.category}</span>
            </div>
            <div className="merchandise-info">
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>
              <div className="merchandise-actions">
                <button 
                  className="primary-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>
                <button 
                  className="secondary-btn"
                  onClick={() => handleViewDetails(item)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMerchandise.length === 0 && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#666" }}>
          <p>No items found in this category.</p>
        </div>
      )}

      {showNotification && (
        <div className="notification">
          <p>✓ Item added to cart! ({cart.length} item{cart.length !== 1 ? 's' : ''} in cart)</p>
        </div>
      )}

      {showDetails && selectedItem && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails}>×</button>
            <div className="modal-image">
              <img src={selectedItem.image} alt={selectedItem.name} />
            </div>
            <div className="modal-info">
              <h2>{selectedItem.name}</h2>
              <p className="modal-price">{selectedItem.price}</p>
              <p className="modal-category">Category: {selectedItem.category}</p>
              <p className="modal-description">{selectedItem.description}</p>
              <div className="modal-details">
                <div>
                  <strong>Available Sizes:</strong>
                  <div className="size-options">
                    {selectedItem.sizes.map((size) => (
                      <span key={size} className="size-badge">{size}</span>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: "1rem" }}>
                  <strong>Available Colors:</strong>
                  <div className="color-options">
                    {selectedItem.colors.map((color) => (
                      <span key={color} className="color-badge">{color}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button 
                  className="primary-btn"
                  onClick={() => {
                    handleAddToCart(selectedItem);
                    closeDetails();
                  }}
                >
                  Add to Cart
                </button>
                <button className="secondary-btn" onClick={closeDetails}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="official-merchandise">
        <h2>Official Kawasaki Merchandise</h2>
        <p>
          All products are officially licensed and feature authentic Kawasaki branding. 
          Shop with confidence knowing you're getting genuine quality merchandise.
        </p>
      </section>
    </div>
  );
}

export default ClothingAndMerchendises;
