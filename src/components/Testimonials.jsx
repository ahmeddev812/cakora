import { useState, useEffect } from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      text: 'The most delicious cake I\'ve ever had! My wedding cake was absolutely stunning and tasted even better than it looked.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/32.jpg'
    },
    {
      id: 2,
      name: 'Michael Chen',
      text: 'Ordered a custom birthday cake for my daughter. The attention to detail was incredible and it was the highlight of the party!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/54.jpg'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      text: 'Cakora has been our go-to bakery for all special occasions. Consistent quality and beautiful designs every time.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/65.jpg'
    },
    {
      id: 4,
      name: 'David Wilson',
      text: 'The chocolate cake is to die for! Ordered for my anniversary and my wife couldn\'t stop raving about it.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [testimonials.length])

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="star">★</span>
        ))}
      </div>
    )
  }

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        
        <div className="testimonial-carousel">
          <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-slide">
                <div className="testimonial-content">
                  <div className="testimonial-text">
                    <p>"{testimonial.text}"</p>
                  </div>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} />
                    <div>
                      <h4>{testimonial.name}</h4>
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="carousel-dots">
            {testimonials.map((_, index) => (
              <button key={index} className={`dot ${index === currentIndex ? 'active' : ''}`} onClick={() => setCurrentIndex(index)} />
            ))}
          </div>
          
          <button className="carousel-btn prev" onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}>‹</button>
          <button className="carousel-btn next" onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}>›</button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials