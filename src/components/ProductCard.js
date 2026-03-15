import React, { useState } from 'react';

function ProductCard({ product, onBuy }) {
  const [quantity, setQuantity] = useState(1);
  const [buying, setBuying] = useState(false);

  const handleBuyClick = async () => {
    setBuying(true);
    try {
      await onBuy(product.id, quantity);
    } finally {
      setBuying(false);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= product.purchaseLimit) {
      setQuantity(value);
    }
  };

  const isOutOfStock = product.availableStock === 0;
  const stockPercentage = (product.availableStock / 100) * 100; 

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="product-image">
        <img 
          src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'} 
          alt={product.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
          }}
        />
        {product.discountPercentage > 0 && (
          <span className="discount-badge">-{product.discountPercentage}%</span>
        )}
        {isOutOfStock && (
          <div className="sold-out-overlay">
            <span>HẾT HÀNG</span>
          </div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="price-section">
          <div className="price-row">
            <span className="original-price">
              {product.originalPrice.toLocaleString('vi-VN')}đ
            </span>
            <span className="sale-price">
              {product.salePrice.toLocaleString('vi-VN')}đ
            </span>
          </div>
        </div>

        <div className="stock-section">
          <div className="stock-info">
            <span className="stock-label">Còn lại:</span>
            <span className={`stock-value ${product.availableStock < 10 ? 'low-stock' : ''}`}>
              {product.availableStock} sản phẩm
            </span>
          </div>
          <div className="stock-bar">
            <div 
              className="stock-bar-fill" 
              style={{ width: `${Math.min(stockPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="purchase-limit">
            Giới hạn: {product.purchaseLimit} sản phẩm/người
          </div>
        </div>

        {!isOutOfStock && (
          <div className="quantity-section">
            <label htmlFor={`quantity-${product.id}`}>Số lượng:</label>
            <input
              id={`quantity-${product.id}`}
              type="number"
              min="1"
              max={product.purchaseLimit}
              value={quantity}
              onChange={handleQuantityChange}
              disabled={buying}
            />
          </div>
        )}

        <button 
          className={`buy-button ${isOutOfStock ? 'disabled' : ''}`}
          onClick={handleBuyClick}
          disabled={isOutOfStock || buying}
        >
          {buying ? '⏳ Đang xử lý...' : isOutOfStock ? '😢 Hết hàng' : '🛒 Mua ngay'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
