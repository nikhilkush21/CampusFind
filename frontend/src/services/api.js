// services/api.js - one Axios object used by every page to talk to the backend
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Before every request, attach the login token (if we have one)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("campusfind_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
