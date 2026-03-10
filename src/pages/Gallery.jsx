import React from 'react';

const Gallery = () => {
  return (
    <div>
      <section className="hero">
        <h1>Our Gallery</h1>
        <p>Witness the transformation and beauty we create for our valued clients</p>
      </section>

      <section className="gallery">
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=center" alt="Modern salon interior with elegant styling stations" />
          <img src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=400&fit=crop&crop=center" alt="Professional hair styling session" />
          <img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&h=400&fit=crop&crop=center" alt="Relaxing facial treatment room" />
          <img src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop&crop=center" alt="Premium barber tools and equipment" />
          <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center" alt="Luxurious spa treatment area" />
          <img src="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=600&h=400&fit=crop&crop=center" alt="Elegant unisex salon waiting area" />
          <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop&crop=center" alt="Professional hair coloring service" />
          <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&crop=center" alt="Luxury manicure and pedicure station" />
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop&crop=center" alt="Serenity spa relaxation room" />
          <img src="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&h=400&fit=crop&crop=center" alt="Modern unisex salon design" />
          {/* Men's specific photos */}
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop&crop=center" alt="Professional men's haircut and styling" />
          <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop&crop=center" alt="Men's beard grooming session" />
          <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center" alt="Luxury men's grooming station" />
          <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop&crop=center" alt="Men's facial treatment" />
          <img src="https://images.unsplash.com/photo-1622296089863-9a4bf4c8b5ae?w=600&h=400&fit=crop&crop=center" alt="Professional barber chair setup" />
          <img src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=400&fit=crop&crop=center" alt="Men's hair styling and finishing" />
          <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop&crop=center" alt="Luxury salon reception area" />
          <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center" alt="Premium beauty treatment room" />
          <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&crop=center" alt="Elegant nail care station" />
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop&crop=center" alt="Tranquil spa environment" />
        </div>
      </section>
    </div>
  );
};

export default Gallery;