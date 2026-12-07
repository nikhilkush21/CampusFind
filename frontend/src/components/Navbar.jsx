// components/Navbar.jsx - top navigation bar (changes based on login status)
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Search, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <Search size={22} /> Find<span>It</span>
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/lost" onClick={closeMenu}>Lost Items</NavLink>
          <NavLink to="/found" onClick={closeMenu}>Found Items</NavLink>

          {user && (
            <>
              <NavLink to="/report/lost" onClick={closeMenu}>Report Lost</NavLink>
              <NavLink to="/report/found" onClick={closeMenu}>Report Found</NavLink>
              <NavLink to="/my-reports" onClick={closeMenu}>My Reports</NavLink>
            </>
          )}
          {user && user.role === "admin" && (
            <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
          )}

          {user ? (
            <div className="nav-user">
              <NavLink to="/profile" onClick={closeMenu} className="nav-profile">
                {user.name}
              </NavLink>
              <button className="btn btn-outline btn-small" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="nav-user">
              <NavLink to="/login" onClick={closeMenu} className="btn btn-outline btn-small">Login</NavLink>
              <NavLink to="/register" onClick={closeMenu} className="btn btn-accent btn-small">Register</NavLink>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
