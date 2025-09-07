import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:4000", // backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: interceptors (e.g., add token)
apiClient.interceptors.request.use(
  (config) => {
    // Example: if token exists, attach it
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;
