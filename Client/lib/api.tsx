import axios from "axios"; //Axios simplifies making requests, handling responses, and managing errors.
import { ACCESS_TOKEN } from "./constant";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000",
});

api.interceptors.request.use(
  (config) => {
    // Skip auth for registration and login endpoints
    const skipAuthEndpoints = ['/api/lecturer/register/', '/api/student/register/', '/api/token/'];
    const isSkipAuth = skipAuthEndpoints.some(endpoint => config.url?.includes(endpoint));
    
    if (!isSkipAuth) {
      const token = localStorage.getItem(ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
