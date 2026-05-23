const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
require('dotenv').config();

const pageRoutes = require('./routes/page.routes');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/page', pageRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Facebook Page API is running!' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err.response && err.response.data) {
    const fbError = err.response.data.error || {};
    const fbCode = fbError.code;
    const fbMsg = fbError.message || '';

    console.error('[ERROR HANDLER] Facebook API Error Detail:', JSON.stringify(err.response.data, null, 2));

    let httpStatus = err.response.status || 500;
    let friendlyMessage = fbMsg;

    // Ánh xạ mã lỗi Facebook -> HTTP Status Code chuẩn
    if (fbCode === 190) {
      httpStatus = 401; // Unauthorized
      friendlyMessage = 'Lỗi xác thực (401): Token truy cập Facebook đã hết hạn, bị thu hồi hoặc không hợp lệ. Vui lòng kiểm tra lại PAGE_ACCESS_TOKEN.';
    } else if (fbCode === 10 || fbCode === 200 || fbCode === 283) {
      httpStatus = 403; // Forbidden
      friendlyMessage = 'Lỗi phân quyền (403): Token hiện tại không có quyền truy cập hoặc thực hiện thao tác này trên Trang.';
    } else if (fbCode === 100) {
      // Ví dụ: Unsupported get request cho Page ID sai/không tồn tại
      httpStatus = 400; // Bad Request / Not Found
      friendlyMessage = `Lỗi yêu cầu (400): Tham số không hợp lệ hoặc đối tượng không tồn tại. Chi tiết lỗi từ Facebook: ${fbMsg}`;
    } else if (fbCode === 4 || fbCode === 17 || fbCode === 32 || fbCode === 613) {
      httpStatus = 429; // Too Many Requests
      friendlyMessage = 'Lỗi giới hạn lượt gọi (429): Bạn đã vượt quá giới hạn tần suất gọi API của Facebook. Vui lòng thử lại sau.';
    }

    return res.status(httpStatus).json({
      success: false,
      error: {
        code: httpStatus,
        message: friendlyMessage,
        fb_original_error: fbError
      }
    });
  }

  // Lỗi nội bộ server không liên quan Facebook Graph API
  res.status(500).json({ 
    success: false,
    error: {
      code: 500,
      message: err.message || 'Lỗi hệ thống nội bộ'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});