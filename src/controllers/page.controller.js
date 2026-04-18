const fb = require('../services/facebook.service');

const getPage = async (req, res, next) => {
  try {
    const data = await fb.getPageInfo(req.params.pageId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getPosts = async (req, res, next) => {
  try {
    const data = await fb.getPagePosts(req.params.pageId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, error: 'message is required' });
    }
    const data = await fb.createPost(req.params.pageId, message);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const data = await fb.deletePost(req.params.postId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getComments = async (req, res, next) => {
  try {
    const data = await fb.getPostComments(req.params.postId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getLikes = async (req, res, next) => {
  try {
    const data = await fb.getPostLikes(req.params.postId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getInsights = async (req, res, next) => {
  try {
    const data = await fb.getPageInsights(req.params.pageId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPage,
  getPosts,
  createPost,
  deletePost,
  getComments,
  getLikes,
  getInsights,
};