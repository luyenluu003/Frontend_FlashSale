import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/flash-sale',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Response interceptor để xử lý lỗi tập trung
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      console.error('API Error:', error.response.data.message);
    } else if (error.request) {
      console.error('Network Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// API functions
export const flashSaleAPI = {
  // Lấy danh sách sản phẩm Flash Sale
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Lấy chi tiết 1 sản phẩm
  getProductById: async (productId) => {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  },

  // Đặt hàng Flash Sale
  createOrder: async (orderData) => {
    const response = await api.post('/order', orderData);
    return response.data;
  }
};

export default api;
