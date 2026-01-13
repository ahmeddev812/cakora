import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>CAKORA</h2>
            <p>Handcrafted cakes for every occasion since 2010</p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h4>Cake Types</h4>
              <ul>
                <li>Birthday Cakes</li>
                <li>Wedding Cakes</li>
                <li>Custom Cakes</li>
                <li>Cupcakes</li>
                <li>Seasonal Specials</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">📷</a>
              <a href="#" className="social-icon">🐦</a>
              <a href="#" className="social-icon">📹</a>
            </div>
            <p className="copyright">© {currentYear} CAKORA. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer