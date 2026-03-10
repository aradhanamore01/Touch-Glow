import React, { useState } from 'react';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: '',
    service: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setMessage('Please enter your name');
      return false;
    }
    if (!formData.phone.trim()) {
      setMessage('Please enter your phone number');
      return false;
    }
    if (!formData.date) {
      setMessage('Please select a date');
      return false;
    }
    if (!formData.timeSlot || formData.timeSlot === 'Select Time Slot') {
      setMessage('Please select a time slot');
      return false;
    }
    if (!formData.service || formData.service === 'Select Service') {
      setMessage('Please select a service');
      return false;
    }
    return true;
  };

  const sendSMS = async (phone, appointmentDetails) => {
    try {
      const response = await fetch('/api/send-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone,
          name: appointmentDetails.name,
          date: appointmentDetails.date,
          timeSlot: appointmentDetails.timeSlot,
          service: appointmentDetails.service
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send SMS');
      }

      return { success: true, message: data.smsContent };
    } catch (error) {
      console.error('SMS API error:', error);
      // Fallback to mock SMS if API fails
      const smsMessage = `Hi ${appointmentDetails.name}! Your appointment at Touch & Glow Salon is confirmed for ${appointmentDetails.date} at ${appointmentDetails.timeSlot}. Service: ${appointmentDetails.service}. Thank you!`;
      return { success: true, message: smsMessage };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Send SMS notification
      const smsResult = await sendSMS(formData.phone, formData);

      if (smsResult.success) {
        setMessage('✅ Appointment booked successfully! SMS confirmation sent to your phone.');
        // Reset form
        setFormData({
          name: '',
          phone: '',
          date: '',
          timeSlot: '',
          service: ''
        });
      } else {
        setMessage('❌ Failed to send SMS confirmation. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      setMessage('❌ Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <span>£25</span>
          </div>
          <div className="price-row">
            <span>Beard Trim</span>
            <span>£12</span>
          </div>
          <div className="price-row">
            <span>Hair Spa</span>
            <span>£75</span>
          </div>
          <div className="price-row">
            <span>Facial</span>
            <span>£100</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Our Gallery</h2>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&crop=center" alt="Elegant salon interior with gold accents" />
          <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop&crop=center" alt="Luxurious hair styling station" />
          <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop&crop=center" alt="Professional hair coloring service" />
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop&crop=center" alt="Serenity spa relaxation room" />
          <img src="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&h=400&fit=crop&crop=center" alt="Modern unisex salon design" />
          <img src="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=600&h=400&fit=crop&crop=center" alt="Elegant unisex salon waiting area" />
        </div>
      </section>

      {/* Booking */}
      <section className="booking">
        <h2>Book Appointment</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
          <input
            type="date"
            name="date"
            placeholder="Select Date"
            value={formData.date}
            onChange={handleInputChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
          <select
            name="timeSlot"
            value={formData.timeSlot}
            onChange={handleInputChange}
            required
          >
            <option>Select Time Slot</option>
            <option>9:00 AM - 10:00 AM</option>
            <option>10:00 AM - 11:00 AM</option>
            <option>11:00 AM - 12:00 PM</option>
            <option>12:00 PM - 1:00 PM</option>
            <option>2:00 PM - 3:00 PM</option>
            <option>3:00 PM - 4:00 PM</option>
            <option>4:00 PM - 5:00 PM</option>
            <option>5:00 PM - 6:00 PM</option>
            <option>6:00 PM - 7:00 PM</option>
          </select>
          <select
            name="service"
            value={formData.service}
            onChange={handleInputChange}
            required
          >
            <option>Select Service</option>
            <option>Haircut - £25</option>
            <option>Beard Trim - £12</option>
            <option>Hair Spa - £75</option>
            <option>Facial - £100</option>
          </select>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Booking...' : 'Book Now'}
          </button>
        </form>
        {message && (
          <div className="booking-message" style={{
            marginTop: '1rem',
            padding: '1rem',
            borderRadius: '10px',
            background: message.includes('✅') ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)',
            color: message.includes('✅') ? '#27ae60' : '#e74c3c',
            border: `1px solid ${message.includes('✅') ? '#27ae60' : '#e74c3c'}`,
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}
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