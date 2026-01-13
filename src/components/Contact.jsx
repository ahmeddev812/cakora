import { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    cakeType: 'birthday'
  })

  const cakeTypes = [
    { value: 'birthday', label: 'Birthday Cake' },
    { value: 'wedding', label: 'Wedding Cake' },
    { value: 'anniversary', label: 'Anniversary Cake' },
    { value: 'custom', label: 'Custom Design' },
    { value: 'cupcakes', label: 'Cupcakes' },
    { value: 'other', label: 'Other' }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Order request submitted successfully! We will contact you shortly.')
    setFormData({
      name: '',
      email: '',
      message: '',
      cakeType: 'birthday'
    })
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Order Your Cake</h2>
        <p className="contact-subtitle">Fill out the form below and we'll get back to you within 24 hours</p>
        
        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your.email@example.com" />
            </div>
            
            <div className="form-group">
              <label htmlFor="cakeType">Cake Type *</label>
              <select id="cakeType" name="cakeType" value={formData.cakeType} onChange={handleChange} required>
                {cakeTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Special Requests *</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Tell us about your cake ideas, occasion, dietary requirements, etc." />
            </div>
            
            <button type="submit" className="btn submit-btn">Submit Order Request</button>
          </form>
          
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <h4>Visit Us</h4>
                <p>123 Sweet Street, Bakery Town</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">📞</div>
              <div>
                <h4>Call Us</h4>
                <p>(123) 456-7890</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">✉️</div>
              <div>
                <h4>Email Us</h4>
                <p>hello@cakora.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">⏰</div>
              <div>
                <h4>Business Hours</h4>
                <p>Monday - Friday: 8AM - 8PM</p>
                <p>Saturday - Sunday: 9AM - 6PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact