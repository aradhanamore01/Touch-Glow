import React from 'react';
import { FaCut, FaMagic, FaSpa, FaHandSparkles, FaGem, FaUserFriends } from 'react-icons/fa';

const Services = () => {
  return (
    <div>
      <section className="hero">
        <h1>Our Services</h1>
        <p>Indulge in our comprehensive range of premium beauty and grooming treatments</p>
      </section>

      <section className="services">
        <div className="service-container">
          <div className="service-card">
            <div className="service-icon">
              <FaCut />
            </div>
            <h3>Hair Styling</h3>
            <p>Expert haircuts, styling, and coloring for men and women. We use premium products and techniques to give you the perfect look.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <FaMagic />
            </div>
            <h3>Beard Grooming</h3>
            <p>Professional beard trimming, shaping, and maintenance. Includes hot towel service and premium beard oils.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <FaSpa />
            </div>
            <h3>Facial Treatments</h3>
            <p>Rejuvenating facials, deep cleansing, and skin treatments using natural and organic products for healthy, glowing skin.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <FaGem />
            </div>
            <h3>Hair Spa</h3>
            <p>Deep conditioning treatments to nourish and repair your hair. Perfect for damaged or dry hair restoration.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <FaHandSparkles />
            </div>
            <h3>Manicure & Pedicure</h3>
            <p>Complete nail care services with professional tools and products. Includes hand and foot massages.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <FaUserFriends />
            </div>
            <h3>Body Treatments</h3>
            <p>Full body massages, scrubs, and treatments to relax and rejuvenate your body and mind.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;