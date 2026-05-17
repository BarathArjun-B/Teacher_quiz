import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("smartquiz_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("smartquiz_token");
      localStorage.removeItem("smartquiz_user");
      if (!window.location.pathname.startsWith("/login") && !window.location.pathname.startsWith("/quiz")) {
        window.location.assign("/login?session=expired");
      }
    }
    return Promise.reject(error);
  }
);

export function publicQuizUrl(shareLink) {
  return `${window.location.origin}/quiz/${shareLink}`;
}
