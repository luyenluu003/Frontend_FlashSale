# Flash Sale API - Hướng dẫn cho Frontend Developer

## 🌐 Base URL
```
http://localhost:8080
```

## 📋 APIs cho Frontend

### 1. Lấy danh sách sản phẩm Flash Sale

**Endpoint:** `GET /api/flash-sale/products`

**Response:**
```json
[
  {
    "id": 1,
    "name": "iPhone 15 Pro 256GB",
    "description": "Chip A17 Pro, Camera 48MP",
    "originalPrice": 29990000,
    "salePrice": 24990000,
    "discountPercentage": 17,
    "imageUrl": "https://...",
    "availableStock": 95,
    "purchaseLimit": 5,
    "isActive": true
  }
]
```

**React Example:**
```jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/flash-sale/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Giá gốc: {product.originalPrice.toLocaleString()}đ</p>
          <p>Giá sale: {product.salePrice.toLocaleString()}đ</p>
          <p>Giảm: {product.discountPercentage}%</p>
          <p>Còn lại: {product.availableStock} sản phẩm</p>
        </div>
      ))}
    </div>
  );
}
```

**Vue 3 Example:**
```vue
<template>
  <div>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <div v-for="product in products" :key="product.id">
        <h3>{{ product.name }}</h3>
        <p>Giá gốc: {{ product.originalPrice.toLocaleString() }}đ</p>
        <p>Giá sale: {{ product.salePrice.toLocaleString() }}đ</p>
        <p>Giảm: {{ product.discountPercentage }}%</p>
        <p>Còn lại: {{ product.availableStock }} sản phẩm</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const products = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const response = await axios.get('http://localhost:8080/api/flash-sale/products');
    products.value = response.data;
  } catch (error) {
    console.error('Error:', error);
  } finally {
    loading.value = false;
  }
});
</script>
```

**Vanilla JavaScript:**
```javascript
fetch('http://localhost:8080/api/flash-sale/products')
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      console.log(product.name, product.salePrice);
    });
  })
  .catch(error => console.error('Error:', error));
```

---

### 2. Đặt hàng Flash Sale

**Endpoint:** `POST /api/flash-sale/order`

**Request Body:**
```json
{
  "userId": 1,
  "productId": 1,
  "quantity": 2
}
```

**Success Response (202):**
```json
{
  "orderId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "PENDING",
  "message": "Order accepted for processing"
}
```

**Error Response (400):**
```json
{
  "timestamp": "2024-03-14T05:23:45.123",
  "status": 400,
  "error": "Bad Request",
  "message": "Product out of stock"
}
```

**React Example:**
```jsx
import { useState } from 'react';
import axios from 'axios';

function BuyButton({ productId, userId }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleBuy = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:8080/api/flash-sale/order', {
        userId: userId,
        productId: productId,
        quantity: 1
      });

      setMessage(`✅ Đặt hàng thành công! Mã đơn: ${response.data.orderId}`);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Đã xảy ra lỗi';
      setMessage(`❌ ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleBuy} disabled={loading}>
        {loading ? 'Đang xử lý...' : 'Mua ngay'}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
```

**Vue 3 Example:**
```vue
<template>
  <div>
    <button @click="handleBuy" :disabled="loading">
      {{ loading ? 'Đang xử lý...' : 'Mua ngay' }}
    </button>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const props = defineProps(['productId', 'userId']);
const loading = ref(false);
const message = ref('');

const handleBuy = async () => {
  loading.value = true;
  message.value = '';

  try {
    const response = await axios.post('http://localhost:8080/api/flash-sale/order', {
      userId: props.userId,
      productId: props.productId,
      quantity: 1
    });

    message.value = `✅ Đặt hàng thành công! Mã đơn: ${response.data.orderId}`;
  } catch (error) {
    const errorMsg = error.response?.data?.message || 'Đã xảy ra lỗi';
    message.value = `❌ ${errorMsg}`;
  } finally {
    loading.value = false;
  }
};
</script>
```

**Vanilla JavaScript:**
```javascript
function buyProduct(userId, productId, quantity) {
  fetch('http://localhost:8080/api/flash-sale/order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      userId: userId,
      productId: productId,
      quantity: quantity
    })
  })
  .then(response => {
    if (!response.ok) {
      return response.json().then(err => Promise.reject(err));
    }
    return response.json();
  })
  .then(data => {
    alert(`Đặt hàng thành công! Mã đơn: ${data.orderId}`);
  })
  .catch(error => {
    alert(`Lỗi: ${error.message || 'Đã xảy ra lỗi'}`);
  });
}
```

---

### 3. Lấy chi tiết 1 sản phẩm

**Endpoint:** `GET /api/flash-sale/products/{productId}`

**Example:** `GET /api/flash-sale/products/1`

**Response:**
```json
{
  "id": 1,
  "name": "iPhone 15 Pro 256GB",
  "description": "Chip A17 Pro, Camera 48MP",
  "originalPrice": 29990000,
  "salePrice": 24990000,
  "discountPercentage": 17,
  "imageUrl": "https://...",
  "availableStock": 95,
  "purchaseLimit": 5,
  "isActive": true
}
```

**React Example:**
```jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

function ProductDetail({ productId }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/flash-sale/products/${productId}`)
      .then(response => setProduct(response.data))
      .catch(error => console.error('Error:', error));
  }, [productId]);

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Giá: {product.salePrice.toLocaleString()}đ</p>
    </div>
  );
}
```

---

## 🔥 Complete React Component Example

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FlashSale.css';

const API_BASE_URL = 'http://localhost:8080/api/flash-sale';

function FlashSale() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId] = useState(1); // Simulate logged-in user

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
      alert('Không thể tải sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (productId, quantity = 1) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/order`, {
        userId,
        productId,
        quantity
      });

      alert(`✅ Đặt hàng thành công!\nMã đơn: ${response.data.orderId}`);
      
      // Reload products to update stock
      loadProducts();
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Đã xảy ra lỗi';
      alert(`❌ ${errorMsg}`);
    }
  };

  if (loading) {
    return <div className="loading">Đang tải sản phẩm...</div>;
  }

  return (
    <div className="flash-sale">
      <h1>⚡ FLASH SALE - SĂN DEAL GIÁ SỐC</h1>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.imageUrl} alt={product.name} />
            
            <h3>{product.name}</h3>
            <p className="description">{product.description}</p>
            
            <div className="price-section">
              <span className="original-price">
                {product.originalPrice.toLocaleString()}đ
              </span>
              <span className="sale-price">
                {product.salePrice.toLocaleString()}đ
              </span>
              <span className="discount">-{product.discountPercentage}%</span>
            </div>
            
            <div className="stock-info">
              <span>Còn lại: {product.availableStock} sản phẩm</span>
              <span>Giới hạn: {product.purchaseLimit}/người</span>
            </div>
            
            <button 
              className="buy-button"
              onClick={() => handleBuy(product.id)}
              disabled={product.availableStock === 0}
            >
              {product.availableStock === 0 ? 'Hết hàng' : 'Mua ngay'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FlashSale;
```

---

## 🎨 CSS Example

```css
.flash-sale {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.flash-sale h1 {
  text-align: center;
  color: #e74c3c;
  margin-bottom: 30px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
}

.product-card h3 {
  margin: 15px 0 10px;
  font-size: 1.2rem;
}

.description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 15px;
}

.price-section {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.original-price {
  text-decoration: line-through;
  color: #999;
}

.sale-price {
  font-size: 1.5rem;
  color: #e74c3c;
  font-weight: bold;
}

.discount {
  background: #e74c3c;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.9rem;
}

.stock-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 15px;
}

.buy-button {
  width: 100%;
  padding: 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.buy-button:hover:not(:disabled) {
  background: #2980b9;
}

.buy-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading {
  text-align: center;
  padding: 50px;
  font-size: 1.2rem;
}
```

---

## ⚠️ Error Handling

### Các lỗi thường gặp:

**1. Hết hàng (400):**
```json
{
  "message": "Product out of stock"
}
```

**2. Vượt giới hạn mua (400):**
```json
{
  "message": "Purchase limit exceeded: current=5, limit=5"
}
```

**3. Validation error (400):**
```json
{
  "message": "Quantity must be at least 1"
}
```

**4. Product not found (404):**
```json
{
  "message": "Product not found: 999"
}
```

### Error Handling Example:

```javascript
try {
  const response = await axios.post('/api/flash-sale/order', orderData);
  // Success
} catch (error) {
  if (error.response) {
    // Server responded with error
    const status = error.response.status;
    const message = error.response.data.message;
    
    if (status === 400) {
      if (message.includes('out of stock')) {
        alert('Sản phẩm đã hết hàng!');
      } else if (message.includes('limit exceeded')) {
        alert('Bạn đã mua quá giới hạn cho phép!');
      }
    } else if (status === 404) {
      alert('Sản phẩm không tồn tại!');
    }
  } else {
    // Network error
    alert('Lỗi kết nối! Vui lòng thử lại.');
  }
}
```

---

## 🔧 CORS Configuration

API đã enable CORS cho tất cả origins. Nếu gặp CORS error, kiểm tra:

1. Backend đang chạy tại `http://localhost:8080`
2. Frontend đang gọi đúng URL
3. Request có header `Content-Type: application/json`

---

## 📦 Axios Setup (Recommended)

```javascript
// api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/flash-sale',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add response interceptor for error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      console.error('API Error:', error.response.data.message);
    }
    return Promise.reject(error);
  }
);

export default api;
```

**Usage:**
```javascript
import api from './api';

// Get products
const products = await api.get('/products');

// Create order
const order = await api.post('/order', { userId: 1, productId: 1, quantity: 2 });
```

---

## 🚀 Quick Start

1. **Install axios:**
```bash
npm install axios
```

2. **Copy component code** từ examples trên

3. **Start backend:**
```bash
mvn spring-boot:run
```

4. **Start frontend:**
```bash
npm start
```

5. **Test API:**
- Mở browser: `http://localhost:3000`
- Click "Mua ngay" để test

---

## 📞 Support

Nếu gặp vấn đề:
1. Check backend logs
2. Check browser console
3. Verify API endpoint đang chạy: `http://localhost:8080/api/flash-sale/health`

Happy coding! 🎉
