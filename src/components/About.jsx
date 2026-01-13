import './About.css'
import aboutImage from '../assets/about-image.jpg'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Our Story</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Sweet Beginnings Since 2010</h3>
            <p>
              Cakora started as a small home bakery with a passion for creating beautiful, 
              delicious cakes that bring people together. What began as a hobby quickly 
              turned into a beloved local bakery known for our attention to detail and 
              commitment to quality.
            </p>
            <p>
              Our founder, Sarah, believed that every celebration deserves a special cake. 
              From birthdays to weddings, anniversaries to simple weeknight treats, we pour 
              our hearts into every creation.
            </p>
            <div className="features">
              <div className="feature">
                <div className="feature-icon">🍰</div>
                <h4>Premium Ingredients</h4>
                <p>We use only the finest ingredients, sourced locally when possible</p>
              </div>
              <div className="feature">
                <div className="feature-icon">👩‍🍳</div>
                <h4>Expert Craftsmanship</h4>
                <p>Each cake is handcrafted by our experienced pastry chefs</p>
              </div>
              <div className="feature">
                <div className="feature-icon">❤️</div>
                <h4>Made with Love</h4>
                <p>Every creation is infused with passion and attention to detail</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src={aboutImage} 
              alt="Baker decorating a cake"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About