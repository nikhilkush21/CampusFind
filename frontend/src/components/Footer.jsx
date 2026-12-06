// components/Footer.jsx - bottom section of every page
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h4>CampusFind</h4>
          <p>University Lost and Found Management System. For students, faculty, and staff only.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p><a href="/lost">Lost Items</a></p>
          <p><a href="/found">Found Items</a></p>
        </div>
        <div>
          <h4>Help</h4>
          <p>Use your university email to register.</p>
          <p>Keep private proof details to yourself.</p>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} CampusFind. Built with the MERN stack.</p>
    </footer>
  );
}

export default Footer;
