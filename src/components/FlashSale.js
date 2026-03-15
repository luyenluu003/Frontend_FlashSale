import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { flashSaleAPI } from '../api';
import ProductCard from './ProductCard';
import './FlashSale.css';

function FlashSale() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1); // User ID để test

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setError(null);
      const data = await flashSaleAPI.getProducts();
      setProducts(data);
    } catch (err) {
      setError('Không thể tải danh sách sản phẩm. Vui lòng thử lại sau.');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (productId, quantity = 1) => {
    try {
      const response = await flashSaleAPI.createOrder({
        userId,
        productId,
        quantity
      });

      toast.success(
        `Đặt hàng thành công!\nMã đơn: ${response.orderId}`,
        { autoClose: 4000, toastId: response.orderId }
      );
      loadProducts(false); // không show loading spinner khi refresh sau mua
    } catch (err) {
      let errorMsg = 'Đã xảy ra lỗi khi đặt hàng';

      if (err.response?.data?.message) {
        const message = err.response.data.message;
        if (message.includes('out of stock')) {
          errorMsg = 'Sản phẩm đã hết hàng!';
        } else if (message.includes('limit exceeded')) {
          errorMsg = 'Bạn đã mua quá giới hạn cho phép!';
        } else if (message.includes('not found')) {
          errorMsg = 'Sản phẩm không tồn tại!';
        } else {
          errorMsg = message;
        }
      } else if (err.request) {
        errorMsg = 'Lỗi kết nối! Vui lòng kiểm tra backend đang chạy.';
      }

      toast.error(errorMsg, { toastId: Date.now() });
    }
  };

  if (loading) {
    return (
      <div className="flash-sale">
        <div className="loading">
          <div className="spinner"></div>
          <p>Đang tải sản phẩm...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flash-sale">
        <div className="error-container">
          <h2>⚠️ Có lỗi xảy ra</h2>
          <p>{error}</p>
          <button onClick={loadProducts} className="retry-button">
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flash-sale">
      <ToastContainer position="top-right" pauseOnHover closeOnClick />
      <header className="flash-sale-header">
        <h1>⚡ FLASH SALE - SĂN DEAL GIÁ SỐC</h1>
        <p className="subtitle">Số lượng có hạn - Nhanh tay kẻo lỡ!</p>
        
        {/* User ID Input for Testing */}
        <div className="user-id-section">
          <label htmlFor="userId">👤 User ID (để test):</label>
          <input
            id="userId"
            type="number"
            min="1"
            value={userId}
            onChange={(e) => setUserId(parseInt(e.target.value) || 1)}
            placeholder="Nhập User ID"
          />
          <span className="user-id-note">Mỗi user chỉ mua tối đa 2 sản phẩm</span>
        </div>
      </header>

      {products.length === 0 ? (
        <div className="no-products">
          <p>Hiện tại chưa có sản phẩm Flash Sale nào.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onBuy={handleBuy}
            />
          ))}
        </div>
      )}

      <footer className="flash-sale-footer">
        <p>💡 Mỗi khách hàng chỉ được mua tối đa số lượng quy định cho mỗi sản phẩm</p>
        <p className="current-user">Đang mua với User ID: <strong>{userId}</strong></p>
      </footer>
    </div>
  );
}

export default FlashSale;
