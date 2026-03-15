# ⚡ Flash Sale Frontend

Ứng dụng React cho hệ thống Flash Sale, kết nối với backend Spring Boot qua REST API.

## Tính năng

- Hiển thị danh sách sản phẩm Flash Sale với giá gốc, giá sale và % giảm giá
- Đặt hàng với giới hạn số lượng mỗi người dùng
- Cập nhật tồn kho realtime sau khi mua
- Thông báo toast khi đặt hàng thành công / thất bại
- Xử lý các lỗi: hết hàng, vượt giới hạn mua, lỗi kết nối

## Yêu cầu

- Node.js >= 16
- Backend Spring Boot đang chạy tại `http://localhost:8080`

## Cài đặt & Chạy

```bash
npm install
npm start
```

Ứng dụng chạy tại `http://localhost:3000`.

## Cấu trúc project

```
src/
├── api.js              # Axios instance và các hàm gọi API
├── App.js              # Root component
└── components/
    ├── FlashSale.js    # Component chính, quản lý state và logic
    ├── FlashSale.css   # Style cho FlashSale
    └── ProductCard.js  # Card hiển thị từng sản phẩm
```

## API

Backend cần expose các endpoint sau:

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/flash-sale/products` | Lấy danh sách sản phẩm |
| GET | `/api/flash-sale/products/:id` | Lấy chi tiết sản phẩm |
| POST | `/api/flash-sale/order` | Đặt hàng |

Request body khi đặt hàng:
```json
{
  "userId": 1,
  "productId": 1,
  "quantity": 2
}
```

Xem chi tiết tại [FRONTEND-API-GUIDE.md](./FRONTEND-API-GUIDE.md).

## Build production

```bash
npm run build
```

Output tại thư mục `build/`.
