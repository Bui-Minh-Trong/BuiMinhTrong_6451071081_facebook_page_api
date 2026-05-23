# Facebook Page API Integration

Dự án cung cấp các API trung gian (Proxy) để tương tác với **Facebook Page Graph API** (lấy thông tin trang, quản lý bài viết, xem insights, bình luận và lượt thích). Dự án được thiết kế chuẩn chỉnh phục vụ cho việc chấm điểm bài **Lab 1**.

---

## 👤 Thông Tin Sinh Viên
- **Họ và tên:** Bùi Minh Trọng
- **Mã số sinh viên (MSSV):** 6451071081
- **Lớp:** LAB1 - Nhóm N2

---

## 🚀 Các Tính Năng Hoàn Thành Cho Bài 1 (Lab 1)

### 1. Backend Proxy kết nối Facebook Graph API
* Backend đóng vai trò proxy bảo mật, frontend chỉ giao tiếp với Express Backend. Backend tự động lấy Token từ `.env` để giao tiếp với Meta Graph API, ngăn ngừa rò rỉ Token ở phía Client.

### 2. Cơ chế Xác thực & Phân quyền (Authentication & Authorization)
Dự án được bảo vệ bởi middleware xác thực Bearer Token ở header `Authorization: Bearer <token>` phục vụ cho Dashboard Admin:
* **Admin Token:** `admin-token-123` (Có quyền đọc và thực hiện thao tác Đăng bài viết / Xóa bài viết).
* **User Token:** `user-token-456` (Chỉ có quyền đọc - các yêu cầu ghi/xóa sẽ trả về `403 Forbidden`).
* *Đã cấu hình sẵn tính năng xác thực trực tiếp trên Swagger UI.*

### 3. Ghi Log Cuộc Gọi Gửi Đi (Outgoing API Logging)
* Sử dụng Axios Interceptors tự động ghi lại lịch sử gọi API gửi tới Meta (in ra console):
  * **Log Request:** Lưu thời điểm gửi, HTTP Method, URL đích, che giấu các thông tin bảo mật nhạy cảm (`access_token` được ghi dưới dạng `***MASKED_TOKEN***`).
  * **Log Response:** Lưu thời điểm phản hồi, trạng thái HTTP status code và thời gian phản hồi (ms).
  * **Log Error:** Lưu chi tiết phản hồi lỗi trả về từ máy chủ Facebook (error message, error code, fbtrace_id).

### 4. Cơ chế Tự động Thử lại (Axios Retry)
* Tự động thử lại (Retry) tối đa **3 lần** với trễ lũy thừa (Exponential Backoff - trễ 2s, 4s, 8s) khi gặp sự cố kết nối mạng hoặc lỗi server 5xx từ phía Facebook, tăng độ tin cậy và khả năng phục hồi lỗi của ứng dụng.

### 5. Chuẩn hóa Mã Lỗi (Error Mapping)
Ứng dụng tự động chuyển đổi mã lỗi đặc trưng của Facebook Graph API thành mã lỗi HTTP tiêu chuẩn để Client dễ dàng xử lý:
* Lỗi Token hết hạn hoặc sai (Facebook Code `190`) ➔ HTTP **`401 Unauthorized`**.
* Lỗi phân quyền quản trị (Facebook Code `10`/`200`/`283`) ➔ HTTP **`403 Forbidden`**.
* Lỗi Tham số sai hoặc không tìm thấy đối tượng (Facebook Code `100`) ➔ HTTP **`400 Bad Request`**.
* Lỗi giới hạn tần suất gọi (Facebook Code `4`/`17`/`32`/`613`) ➔ HTTP **`429 Too Many Requests`**.

---

## 🛠️ Công Nghệ Sử Dụng
- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios (cấu hình Logging & Retry Interceptors)
- **Tài liệu API:** Swagger UI (`swagger-jsdoc` & `swagger-ui-express` tích hợp Bearer Security Scheme)
- **Phát triển:** Nodemon

---

## 💻 Hướng Dẫn Cài Đặt và Khởi Chạy

### 1. Cài đặt thư viện dependencies
Mở terminal tại thư mục gốc của dự án và chạy lệnh:
```bash
npm install
```

### 2. Cấu hình môi trường (.env)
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

### 3. Khởi chạy server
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

## 📖 Hướng Dẫn Kiểm Thử Tài Liệu API (Swagger UI)
Sau khi chạy server, bạn truy cập đường dẫn sau để xem tài liệu chi tiết và test trực tiếp các API:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

**Các bước kiểm thử trên Swagger UI:**
1. Click vào nút **Authorize** ở phía góc trên bên phải.
2. Điền token của bạn:
   * Nhập `admin-token-123` để đóng vai trò **Admin**.
   * Nhập `user-token-456` để đóng vai trò **User**.
3. Chọn các endpoint tương ứng, click **Try it out** ➔ nhập tham số (ví dụ `pageId`) ➔ click **Execute** để xem kết quả.
