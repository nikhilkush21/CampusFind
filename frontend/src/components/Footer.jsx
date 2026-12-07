// components/Footer.jsx
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h4 style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Search size={18} style={{ color: "var(--accent)" }} /> Find<span style={{ color: "var(--accent)" }}>It</span>
          </h4>
          <p>University Lost and Found Management System. Helping students and faculty reunite with their belongings.</p>
        </div>
        <div>
          <h4>Browse</h4>
          <Link to="/lost">Lost Items</Link>
          <Link to="/found">Found Items</Link>
          <Link to="/report/lost">Report Lost</Link>
          <Link to="/report/found">Report Found</Link>
        </div>
        <div>
          <h4>Help</h4>
          <p>Use your university email to register.</p>
          <p style={{ marginTop: "0.5rem" }}>Keep private proof details to yourself until verified.</p>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} FindIt — Built with the MERN Stack</p>
    </footer>
  );
}

export default Footer;
