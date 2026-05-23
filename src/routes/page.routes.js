const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/page.controller');
const { authenticate } = require('../middlewares/auth.middleware');

/**
 * @swagger
 * tags:
 *   name: Page API
 *   description: Endpoints cho Page Graph API (/{page-id}/...)
 */

/**
 * @swagger
 * /api/page/{pageId}:
 *   get:
 *     summary: Lấy thông tin Page (Yêu cầu login)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *         example: "1112477858609523"
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Chưa xác thực
 */
router.get('/:pageId', authenticate(), ctrl.getPage);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   get:
 *     summary: Lấy danh sách bài đăng (Yêu cầu login)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *         example: "1112477858609523"
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Chưa xác thực
 */
router.get('/:pageId/posts', authenticate(), ctrl.getPosts);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   post:
 *     summary: Tạo bài đăng mới (Chỉ dành cho Admin)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *         example: "1112477858609523"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: "Hello từ API!"
 *     responses:
 *       201:
 *         description: Tạo thành công
 *       401:
 *         description: Chưa xác thực
 *       403:
 *         description: Không có quyền (Yêu cầu admin)
 */
router.post('/:pageId/posts', authenticate('admin'), ctrl.createPost);

/**
 * @swagger
 * /api/page/post/{postId}:
 *   delete:
 *     summary: Xóa bài đăng (Chỉ dành cho Admin)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       401:
 *         description: Chưa xác thực
 *       403:
 *         description: Không có quyền (Yêu cầu admin)
 */
router.delete('/post/:postId', authenticate('admin'), ctrl.deletePost);

/**
 * @swagger
 * /api/page/{pageId}/insights:
 *   get:
 *     summary: Lấy insights của Page (Yêu cầu login)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *         example: "1112477858609523"
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Chưa xác thực
 */
router.get('/:pageId/insights', authenticate(), ctrl.getInsights);

/**
 * @swagger
 * /api/page/post/{postId}/comments:
 *   get:
 *     summary: Lấy comments của bài đăng (Yêu cầu login)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Chưa xác thực
 */
router.get('/post/:postId/comments', authenticate(), ctrl.getComments);

/**
 * @swagger
 * /api/page/post/{postId}/likes:
 *   get:
 *     summary: Lấy likes của bài đăng (Yêu cầu login)
 *     tags: [Page API]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Chưa xác thực
 */
router.get('/post/:postId/likes', authenticate(), ctrl.getLikes);

module.exports = router;