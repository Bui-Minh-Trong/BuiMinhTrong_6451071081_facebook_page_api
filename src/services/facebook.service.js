require('dotenv').config();
const axios = require('axios');

const BASE_URL = process.env.FB_GRAPH_URL;
const TOKEN = process.env.PAGE_ACCESS_TOKEN;

const fbApi = axios.create({
  baseURL: BASE_URL,
});

const getPageInfo = async (pageId) => {
  const { data } = await fbApi.get(`/${pageId}`, {
    params: {
      fields: 'id,name,fan_count,followers_count,about,website,picture',
      access_token: TOKEN,
    },
  });
  return data;
};

const getPagePosts = async (pageId) => {
  const { data } = await fbApi.get(`/${pageId}/posts`, {
    params: {
      fields: 'id,message,created_time,full_picture,permalink_url',
      access_token: TOKEN,
    },
  });
  return data;
};

const createPost = async (pageId, message) => {
  const { data } = await fbApi.post(`/${pageId}/feed`, null, {
    params: {
      message,
      access_token: TOKEN,
    },
  });
  return data;
};

const deletePost = async (postId) => {
  const { data } = await fbApi.delete(`/${postId}`, {
    params: {
      access_token: TOKEN,
    },
  });
  return data;
};

const getPostComments = async (postId) => {
  const { data } = await fbApi.get(`/${postId}/comments`, {
    params: {
      fields: 'id,message,from,created_time',
      access_token: TOKEN,
    },
  });
  return data;
};

const getPostLikes = async (postId) => {
  const { data } = await fbApi.get(`/${postId}/likes`, {
    params: {
      summary: true,
      access_token: TOKEN,
    },
  });
  return data;
};

const getPageInsights = async (pageId) => {
  const { data } = await fbApi.get(`/${pageId}`, {
    params: {
      fields: 'id,name,fan_count,followers_count',
      access_token: TOKEN,
    },
  });
  return {
    data: [
      { name: 'fan_count', description: 'Tổng số người thích trang', value: data.fan_count || 0 },
      { name: 'followers_count', description: 'Tổng số người theo dõi', value: data.followers_count || 0 },
    ]
  };
};

module.exports = {
  getPageInfo,
  getPagePosts,
  createPost,
  deletePost,
  getPostComments,
  getPostLikes,
  getPageInsights,
};