import React from 'react';

/**
 * ProductInfo Component
 * Displays static product information from Oak & Luna
 */
function ProductInfo() {
  return (
    <div className="product-info my-4">
      <h1 className="product-title h3">Pixie Name Necklace - Gold Vermeil</h1>

      <div className="product-price my-3">
        <span className="h4 text-primary fw-bold">$49.00</span>
      </div>

      <div className="product-description">
        <p>
          Delicate and dainty, the Pixie Name Necklace features a personalized nameplate
          suspended on a fine chain. Perfect for layering or wearing alone, this piece
          adds a personal touch to any outfit.
        </p>
      </div>
    </div>
  );
}

export default ProductInfo;
