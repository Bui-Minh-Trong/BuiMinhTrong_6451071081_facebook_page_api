/**
 * Middleware xác thực và phân quyền đơn giản phục vụ cho demo Dashboard Quản trị.
 * Định nghĩa 2 token tĩnh:
 * - Admin Token: admin-token-123 (Có toàn quyền quản lý, tạo, xóa bài viết)
 * - User Token: user-token-456 (Chỉ có quyền đọc dữ liệu)
 */

const ADMIN_TOKEN = 'admin-token-123';
const USER_TOKEN = 'user-token-456';

const authenticate = (requiredRole) => {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false, 
        error: 'Unauthorized: Thiếu token hoặc sai định dạng Bearer Token' 
      });
    }

    const token = authHeader.split(' ')[1];
    let role = null;

    if (token === ADMIN_TOKEN) {
      role = 'admin';
    } else if (token === USER_TOKEN) {
      role = 'user';
    }

    if (!role) {
      return res.status(401).json({ 
        success: false, 
        error: 'Unauthorized: Token không hợp lệ hoặc đã hết hạn' 
      });
    }

    // Gắn thông tin người dùng vào request
    req.user = { role, token };

    // Phân quyền (Authorization)
    if (requiredRole === 'admin' && role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        error: 'Forbidden: Bạn không có quyền thực hiện hành động này. Yêu cầu quyền Admin.' 
      });
    }

    next();
  };
};

module.exports = { 
  authenticate,
  ADMIN_TOKEN,
  USER_TOKEN
};
