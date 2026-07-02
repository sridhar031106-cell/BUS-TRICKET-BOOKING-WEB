import '../styles/footer.css'

function Footer() {
  return (
    <footer id="contact" className="footer-shell">
      <div className="footer-content">
        <div className="footer-column">
          <h5>BusGo</h5>
          <p>Your trusted partner for bus ticket bookings across India.</p>
          <div className="social-links">
            <span>FB</span>
            <span>TW</span>
            <span>IG</span>
            <span>LN</span>
          </div>
        </div>
        <div className="footer-column">
          <h5>Quick Links</h5>
          <a href="#home">About Us</a>
          <a href="#routes">My Bookings</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Blog</a>
        </div>
        <div className="footer-column">
          <h5>Support</h5>
          <a href="#">Help Center</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer-column">
          <h5>Contact</h5>
          <p>+91 1234567890</p>
          <p>support@busgo.com</p>
          <p>Mumbai, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 BusGo. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
