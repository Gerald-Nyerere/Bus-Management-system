import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// routes that MUST NOT send token
const publicRoutes = [
  "/accounts/register/",
  "/accounts/login/", 
];

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");

  const isPublicRoute = publicRoutes.includes(config.url);

  if (token && !isPublicRoute) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;