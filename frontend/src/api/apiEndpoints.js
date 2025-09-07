const apiEndpoints = {
  posts: {
 fetchAll: "/posts",
    create: "/posts",
    delete: (id) => `/posts/${id}`,
  },
  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
  },
};

export default apiEndpoints;
