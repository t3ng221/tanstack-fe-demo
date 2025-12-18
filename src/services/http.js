import axios from 'axios';
import { baseApiUrl } from './endpoints';

// Simulate network delay for better demonstration
const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

const http = axios.create({
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  baseURL: baseApiUrl,
});

// Response interceptor - add delays
http.interceptors.response.use(
  async response => {
    const delayTime = response.config.delayTime || 800;
    await delay(delayTime);
    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default http;
