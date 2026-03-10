import React from 'react';

const About = () => {
  return (
    <div>
      <section className="hero">
        <h1>About Touch & Glow</h1>
        <p>Crafting beauty and confidence since our establishment in Pune</p>
      </section>

      <section className="services" style={{background: 'white', margin: '2rem', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'}}>
        <h2>Our Story</h2>
        <div style={{maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '2rem'}}>
          <p style={{fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem'}}>
            Touch & Glow Unisex Salon was founded with a vision to create a welcoming space where everyone can feel beautiful and confident.
            Our team of experienced professionals is dedicated to providing exceptional service using premium products and the latest techniques.
          </p>
          <p style={{fontSize: '1.1rem', lineHeight: '1.8'}}>
            We believe that beauty is for everyone, and our unisex salon offers a comprehensive range of services for men and women alike.
            From classic haircuts to modern styling, facial treatments to beard grooming, we cater to all your beauty and grooming needs.
          </p>
        </div>
      </section>

      <section className="pricing" style={{margin: '2rem'}}>
        <h2>Why Choose Us?</h2>
        <div className="price-list" style={{background: 'white'}}>
          <div className="price-row">
            <span>Experienced Professionals</span>
            <span>✓</span>
          </div>
          <div className="price-row">
            <span>Premium Products</span>
            <span>✓</span>
          </div>
          <div className="price-row">
            <span>Modern Techniques</span>
            <span>✓</span>
          </div>
          <div className="price-row">
            <span>Hygiene & Safety</span>
            <span>✓</span>
          </div>
          <div className="price-row">
            <span>Personalized Service</span>
            <span>✓</span>
          </div>
          <div className="price-row">
            <span>Affordable Pricing</span>
            <span>✓</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;