const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/page.controller');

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
 *     summary: Lấy thông tin Page
 *     tags: [Page API]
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
 */
router.get('/:pageId', ctrl.getPage);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   get:
 *     summary: Lấy danh sách bài đăng
 *     tags: [Page API]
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
 */
router.get('/:pageId/posts', ctrl.getPosts);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   post:
 *     summary: Tạo bài đăng mới
 *     tags: [Page API]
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
 */
router.post('/:pageId/posts', ctrl.createPost);

/**
 * @swagger
 * /api/page/post/{postId}:
 *   delete:
 *     summary: Xóa bài đăng
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xóa thành công
 */
router.delete('/post/:postId', ctrl.deletePost);

/**
 * @swagger
 * /api/page/{pageId}/insights:
 *   get:
 *     summary: Lấy insights của Page
 *     tags: [Page API]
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
 */
router.get('/:pageId/insights', ctrl.getInsights);

/**
 * @swagger
 * /api/page/post/{postId}/comments:
 *   get:
 *     summary: Lấy comments của bài đăng
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/post/:postId/comments', ctrl.getComments);

/**
 * @swagger
 * /api/page/post/{postId}/likes:
 *   get:
 *     summary: Lấy likes của bài đăng
 *     tags: [Page API]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/post/:postId/likes', ctrl.getLikes);

module.exports = router;