import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./Home";
import Product from "./Product";
import PartsAndAccessories from "./Parts&Accessories";
import ClothingAndMerchendises from "./Clothing&Merchendises";
import Service from "./Service";
import Racing from "./Racing";
import News from "./News";
import "./App.css";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="main-nav">
      <div className="nav-container">
        <Link to="/" className="logo">
          <h2>KAWASAKI</h2>
        </Link>
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
          <Link to="/product" className={location.pathname === "/product" ? "active" : ""}>
            Product
          </Link>
          <Link to="/parts" className={location.pathname === "/parts" ? "active" : ""}>
            Parts & Accessories
          </Link>
          <Link to="/clothing" className={location.pathname === "/clothing" ? "active" : ""}>
            Clothing & Merchandise
          </Link>
          <Link to="/service" className={location.pathname === "/service" ? "active" : ""}>
            Service
          </Link>
          <Link to="/racing" className={location.pathname === "/racing" ? "active" : ""}>
            Racing
          </Link>
          <Link to="/news" className={location.pathname === "/news" ? "active" : ""}>
            News
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/parts" element={<PartsAndAccessories />} />
            <Route path="/clothing" element={<ClothingAndMerchendises />} />
            <Route path="/service" element={<Service />} />
            <Route path="/racing" element={<Racing />} />
            <Route path="/news" element={<News />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h4>About Kawasaki</h4>
              <ul>
                <li>Company</li>
                <li>Rideology</li>
                <li>Heritage</li>
                <li>History</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Service & Warranty</h4>
              <ul>
                <li>Contact Us</li>
                <li>Locate a Dealer</li>
                <li>Kawasaki Warranty</li>
                <li>K-Care</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
                <a href="#">YouTube</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Kawasaki Motors India. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
