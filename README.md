# Facebook Page API Integration

Dự án cung cấp các API để tương tác với **Facebook Page Graph API** (lấy thông tin trang, quản lý bài viết, xem insights, bình luận và lượt thích). Dự án được viết bằng Node.js và Express, tích hợp sẵn tài liệu Swagger UI để dễ dàng chạy thử và demo.

---

## 👤 Thông Tin Sinh Viên
- **Họ và tên:** Bùi Minh Trọng
- **Mã số sinh viên (MSSV):** 6451071081
- **Lớp:** LAB1 - Nhóm N2

---

## 🛠️ Công Nghệ Sử Dụng
- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios (dùng để kết nối trực tiếp với Meta Graph API)
- **Tài liệu API:** Swagger UI (`swagger-jsdoc` & `swagger-ui-express`)
- **Phát triển:** Nodemon (tự động tải lại khi sửa code)

---

## 🚀 Hướng Dẫn Cài Đặt và Khởi Chạy

### 1. Cài đặt môi trường
Đảm bảo máy của bạn đã cài đặt **Node.js** (Khuyên dùng v18+).

### 2. Cài đặt thư viện dependencies
Mở terminal tại thư mục gốc của dự án và chạy lệnh:
```bash
npm install
```

### 3. Cấu hình môi trường (.env)
Tạo file `.env` từ file mẫu `.env.example`:
```bash
cp .env.example .env
```
Mở file `.env` vừa tạo và điền các thông tin Facebook Page của bạn:
```env
PORT=3000
FB_GRAPH_URL=https://graph.facebook.com/v25.0
PAGE_ACCESS_TOKEN=your_facebook_page_access_token_here
PAGE_ID=your_facebook_page_id_here
```

### 4. Khởi chạy server
* **Chế độ phát triển (Development mode - tự động tải lại code):**
  ```bash
  npm run dev
  ```
* **Chế độ chạy thường (Production mode):**
  ```bash
  npm start
  ```

Server sẽ chạy mặc định tại: [http://localhost:3000](http://localhost:3000)

---

## 📖 Tài Liệu API (Swagger UI)
Sau khi chạy server, bạn có thể truy cập vào đường dẫn sau để xem tài liệu chi tiết và test trực tiếp các API:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

---

## 📌 Các Endpoints Hỗ Trợ
Dự án cung cấp các endpoints chính dưới prefix `/api/page`:

### 1. Quản lý Trang (Page)
- **GET** `/:pageId` - Lấy thông tin chi tiết của Trang (Tên, Ảnh đại diện, Lượt thích, Lượt theo dõi).
- **GET** `/:pageId/insights` - Lấy chỉ số phân tích cơ bản (Số người thích trang, Số người theo dõi).

### 2. Quản lý Bài Viết (Feed/Posts)
- **GET** `/:pageId/posts` - Danh sách bài đăng trên Trang.
- **POST** `/:pageId/posts` - Tạo bài viết mới lên Trang.
- **DELETE** `/post/:postId` - Xóa bài viết trên Trang bằng ID bài viết.

### 3. Quản lý Tương Tác
- **GET** `/post/:postId/comments` - Lấy danh sách bình luận của bài viết.
- **GET** `/post/:postId/likes` - Lấy số lượng và danh sách lượt thích của bài viết.
