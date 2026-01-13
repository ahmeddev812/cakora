import { useState } from 'react'
import './Gallery.css'
import cakeImage from '../assets/hero-image.jpg'
import vanillaCakeImage from '../assets/vanilla delight.jpg'
import redvelvetImage from '../assets/red velvet.jpg'
import weddingCakeImage from '../assets/wedding special.png'
import cheesecake from '../assets/cheesecake.png'
import rainbowCakeImage from '../assets/rainbow cake.png'
import customdesginImage from '../assets/custom design.png'
import fruitcakeImage from '../assets/fruit cake.png'
const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const cakeImages = [
    { id: 1, url: cakeImage, title: 'Chocolate Dream' },
    { id: 2, url: vanillaCakeImage, title: 'Vanilla Delight' },
    { id: 3, url: redvelvetImage, title: 'Red Velvet' },
    { id: 4, url: weddingCakeImage, title: 'Wedding Special' },
    { id: 5, url: rainbowCakeImage, title: 'Rainbow Cake' },
    { id: 6, url: customdesginImage, title: 'Custom Design' },
    { id: 7, url: fruitcakeImage, title: 'Fruit Cake' },
    { id: 8, url: cheesecake, title: 'Cheesecake' }
  ]

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2 className="section-title">Our Creations</h2>
        <p className="gallery-subtitle">Browse our collection of handcrafted cakes</p>
        
        <div className="gallery-grid">
          {cakeImages.map((cake) => (
            <div key={cake.id} className="gallery-item" onClick={() => setSelectedImage(cake)}>
              <img src={cake.url} alt={cake.title} />
              <div className="gallery-overlay">
                <h4>{cake.title}</h4>
                <p>Click to view</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedImage(null)}>&times;</button>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery