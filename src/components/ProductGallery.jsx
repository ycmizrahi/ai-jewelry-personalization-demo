import React from 'react';
import { Carousel, Badge } from 'react-bootstrap';

/**
 * ProductGallery Component
 * Displays a Bootstrap carousel with product images (excluding font-guide.png)
 * @param {Object} props
 * @param {Function} props.onImageSelect - Callback when an image is selected
 * @param {number} props.selectedIndex - Currently selected image index
 */
function ProductGallery({ onImageSelect, selectedIndex }) {
  // Product images (excluding font-guide.png)
  const productImages = [
    { filename: '1.png', alt: 'Pixie Name Necklace - View 1' },
    { filename: '2.png', alt: 'Pixie Name Necklace - View 2' },
    { filename: '3.png', alt: 'Pixie Name Necklace - View 3' },
    { filename: '4.png', alt: 'Pixie Name Necklace - View 4' },
  ];

  const handleSelect = (selectedIndex) => {
    onImageSelect(selectedIndex, productImages[selectedIndex].filename);
  };

  return (
    <div className="product-gallery">
      <div style={{ position: 'relative' }}>
        <Carousel
          activeIndex={selectedIndex}
          onSelect={handleSelect}
          interval={null}
          indicators={true}
          controls={true}
          touch={true}
          className="product-carousel"
        >
          {productImages.map((image, index) => (
            <Carousel.Item key={index}>
              <img
                className="d-block w-100"
                src={`/assets/${image.filename}`}
                alt={image.alt}
                style={{
                  maxHeight: '400px',
                  objectFit: 'contain',
                  backgroundColor: '#f8f9fa'
                }}
              />
            </Carousel.Item>
          ))}
        </Carousel>

        {/* AI Selection Badge */}
        <Badge
          bg="primary"
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            zIndex: 10,
            fontSize: '0.9rem',
            padding: '0.6rem 1rem',
            borderRadius: '20px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <i className="bi bi-check-circle-fill"></i>
          <span>Selected for AI</span>
        </Badge>
      </div>
    </div>
  );
}

export default ProductGallery;
