import React from 'react';

const Contact = () => {
  return (
    <div>
      <section className="hero">
        <h1>Contact Us</h1>
        <p>Ready to experience the Touch & Glow difference? Get in touch today</p>
      </section>

      <section className="contact" style={{margin: '2rem'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', maxWidth: '1000px', margin: '0 auto'}}>
          <div>
            <h2 style={{textAlign: 'left', marginBottom: '2rem'}}>Get In Touch</h2>
            <div style={{marginBottom: '2rem'}}>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Address</h3>
              <p>Touch & Glow Unisex Salon</p>
              <p>123 Beauty Street, Pune</p>
              <p>Maharashtra, India - 411001</p>
            </div>
            <div style={{marginBottom: '2rem'}}>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Phone</h3>
              <p>+91 98765 43210</p>
              <p>+91 87654 32109</p>
            </div>
            <div style={{marginBottom: '2rem'}}>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Email</h3>
              <p>info@touchglowsalon.com</p>
              <p>bookings@touchglowsalon.com</p>
            </div>
            <div>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Hours</h3>
              <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
              <p>Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>

          <div>
            <h2 style={{textAlign: 'left', marginBottom: '2rem'}}>Send us a Message</h2>
            <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <input type="text" placeholder="Your Name" style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '10px', fontSize: '1rem'}} />
              <input type="email" placeholder="Your Email" style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '10px', fontSize: '1rem'}} />
              <input type="tel" placeholder="Your Phone" style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '10px', fontSize: '1rem'}} />
              <select style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '10px', fontSize: '1rem'}}>
                <option>Select Service</option>
                <option>Haircut</option>
                <option>Beard Grooming</option>
                <option>Facial</option>
                <option>Hair Spa</option>
                <option>Other</option>
              </select>
              <textarea placeholder="Your Message" rows="5" style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '10px', fontSize: '1rem', resize: 'vertical'}}></textarea>
              <button type="submit" style={{padding: '1rem 2rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '50px', fontSize: '1.1rem', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease'}}>Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;