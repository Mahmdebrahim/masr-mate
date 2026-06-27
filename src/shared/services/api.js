import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {},
  timeout: 16000,
});

api.interceptors.request.use((config) => {
  try {
    const saved = localStorage.getItem("masr-mate-auth");

    if (saved) {
      const parsedData = JSON.parse(saved);

      const token = parsedData?.state?.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  } catch (error) {
    console.error("Error parsing auth token from localStorage:", error);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject({
      message: error?.response?.data?.message || error.message,
      status: error?.response?.status,
      data: error?.response?.data,
      original: error,
    });
  },
);

export default api;
