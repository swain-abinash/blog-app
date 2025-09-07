// src/api/apiService.js
import apiClient from "./apiConfig";
import apiEndpoints from "./apiEndpoints";

const apiService = {
  // Posts
  fetchPosts: () => apiClient.get(apiEndpoints.posts.fetchAll),
  createPost: (data) => apiClient.post(apiEndpoints.posts.create, data),
  deletePost: (id) => apiClient.delete(apiEndpoints.posts.delete(id)),

  // Auth
  signup: (data) => apiClient.post(apiEndpoints.auth.signup, data),
  login: (data) => apiClient.post(apiEndpoints.auth.login, data),
  logout: () => apiClient.post(apiEndpoints.auth.logout),
};

export default apiService;
