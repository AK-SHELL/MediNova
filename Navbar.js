import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-mark">🩺</div>
        <div className="brand-text"><div className="brand-title">MediNova</div>
        <div className="brand-subtitle">HealthConnect</div>
        </div>
      </div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/leadership">Leadership</Link>
      </nav>

      <Link to="/demo">
        <button className="nav-btn">→ View Demo</button>
      </Link>
    </header>
  );
}

export default Navbar;