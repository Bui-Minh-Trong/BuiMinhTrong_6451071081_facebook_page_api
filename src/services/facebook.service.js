require('dotenv').config();
const axios = require('axios');

const BASE_URL = process.env.FB_GRAPH_URL;
const TOKEN = process.env.PAGE_ACCESS_TOKEN;

const fbApi = axios.create({
  baseURL: BASE_URL,
});

// Outgoing Request Logger
fbApi.interceptors.request.use((config) => {
  config.metadata = { startTime: new Date() };
  
  // Bản sao params che token nhạy cảm
  const loggedParams = { ...config.params };
  if (loggedParams.access_token) {
    loggedParams.access_token = '***MASKED_TOKEN***';
  }

  console.log(`[OUTGOING REQUEST] [${config.metadata.startTime.toISOString()}] ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
  console.log(`  Params:`, JSON.stringify(loggedParams));
  if (config.data) {
    console.log(`  Body:`, JSON.stringify(config.data));
  }
  return config;
}, (error) => {
  console.error(`[OUTGOING REQUEST ERROR]`, error);
  return Promise.reject(error);
});

// Outgoing Response Logger & Auto Retry Mechanism
const MAX_RETRIES = 3;
const RETRY_DELAY_BASE_MS = 1000;

fbApi.interceptors.response.use((response) => {
  const endTime = new Date();
  const startTime = response.config.metadata ? response.config.metadata.startTime : endTime;
  const duration = endTime - startTime;

  console.log(`[OUTGOING RESPONSE] [${endTime.toISOString()}] ${response.config.method.toUpperCase()} ${response.config.url} - Status: ${response.status} (${duration}ms)`);
  return response;
}, async (error) => {
  const { config, response, message } = error;
  const endTime = new Date();
  const startTime = (config && config.metadata) ? config.metadata.startTime : endTime;
  const duration = endTime - startTime;

  console.error(`[OUTGOING RESPONSE ERROR] [${endTime.toISOString()}] ${config ? config.method.toUpperCase() : ''} ${config ? config.url : ''} - Failed: ${message} (${duration}ms)`);
  if (response && response.data) {
    console.error(`[OUTGOING RESPONSE ERROR DETAILS] Status: ${response.status} - Data:`, JSON.stringify(response.data, null, 2));
  }

  if (!config) {
    return Promise.reject(error);
  }

  config.__retryCount = config.__retryCount || 0;

  // Điều kiện để tự động thử lại: Lỗi mạng (không response) hoặc Facebook trả lỗi 5xx
  const isNetworkError = !response;
  const isServerError = response && response.status >= 500;

  if (config.__retryCount < MAX_RETRIES && (isNetworkError || isServerError)) {
    config.__retryCount += 1;
    const delayMs = Math.pow(2, config.__retryCount) * RETRY_DELAY_BASE_MS;

    console.warn(`[RETRY SYSTEM] Phát hiện lỗi ${response ? 'Server ' + response.status : 'Mạng'}. Tiến hành thử lại lần ${config.__retryCount}/${MAX_RETRIES} sau ${delayMs}ms...`);
    
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    config.metadata = { startTime: new Date() };
    return fbApi(config);
  }

  return Promise.reject(error);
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