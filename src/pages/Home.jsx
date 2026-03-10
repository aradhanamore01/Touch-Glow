import React from 'react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Touch & Glow</h1>
        <p>Experience luxury beauty and grooming services in the heart of Pune. Where elegance meets expertise.</p>
        <button>Book Your Appointment</button>
      </section>

      {/* Services Preview */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-container">
          <div className="service-card">
            <h3>Hair Styling</h3>
            <p>Professional haircuts and styling for men and women</p>
          </div>
          <div className="service-card">
            <h3>Beard Grooming</h3>
            <p>Expert beard trimming and shaping services</p>
          </div>
          <div className="service-card">
            <h3>Facial Treatments</h3>
            <p>Rejuvenating facials for glowing skin</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing">
        <h2>Pricing</h2>
        <div className="price-list">
          <div className="price-row">
            <span>Haircut</span>
            <span>₹300</span>
          </div>
          <div className="price-row">
            <span>Beard Trim</span>
            <span>₹150</span>
          </div>
          <div className="price-row">
            <span>Hair Spa</span>
            <span>₹900</span>
          </div>
          <div className="price-row">
            <span>Facial</span>
            <span>₹1200</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Our Gallery</h2>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&crop=center" alt="Elegant salon interior with gold accents" />
          <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop&crop=center" alt="Luxurious hair styling station" />
          <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&crop=center" alt="Premium facial treatment room" />
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop&crop=center" alt="Elegant barber chair and mirror" />
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop&crop=center" alt="Luxurious spa treatment area with candles" />
          <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop&crop=center" alt="Modern unisex salon with warm lighting" />
        </div>
      </section>

      {/* Booking */}
      <section className="booking">
        <h2>Book Appointment</h2>
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Phone" />
        <select>
          <option>Select Service</option>
          <option>Haircut</option>
          <option>Facial</option>
          <option>Hair Spa</option>
        </select>
        <button>Book Now</button>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>Touch & Glow Unisex Salon</p>
        <p>Pune, Maharashtra</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>
    </div>
  );
};

export default Home;