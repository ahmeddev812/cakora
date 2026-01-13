import './Hero.css'
import cakeImage from '../assets/hero-image.jpg'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* LEFT SIDE: Content */}
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-title-line">Handcrafted Cakes</span>
              <span className="hero-title-line">Made to Celebrate</span>
              <span className="hero-title-line highlight">Every Moment</span>
            </h1>
            
            <p className="hero-subtitle">
              Freshly baked with premium ingredients and crafted with love to make your celebrations unforgettable.
            </p>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Cake Varieties</div>
              </div>
              <div className="stat">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
            
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
                Order Now
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('gallery')}>
                View Gallery
              </button>
            </div>
          </div>
          
          {/* RIGHT SIDE: Image */}
          <div className="hero-image">
            <div className="cake-image-wrapper">
              <img 
                src={cakeImage} 
                alt="Beautiful decorated cake"
                className="main-cake"
              />
              <div className="floating-element floating-1">🎂</div>
              <div className="floating-element floating-2">✨</div>
              <div className="floating-element floating-3">⭐</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero