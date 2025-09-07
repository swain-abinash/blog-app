import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import Login from "./components/LoginForm";
import Signup from "./components/SignupForm";
import { logout } from "./features/auth/authSlice";
import styled from "styled-components";

// Simple header for blog
const BlogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #007bff;
  color: white;
  border-radius: 8px;
  margin-bottom: 20px;
`;

const LogoutButton = styled.button`
  padding: 6px 12px;
  background: #fff;
  color: #007bff;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #e6e6e6;
  }
`;

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");
  if (confirmLogout) {
    dispatch(logout());
  }
};


  return (
    <Router>
      <Routes>
        {/* Home / Blog page */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <div style={{ padding: "20px" }}>
                <BlogHeader>
                  <h1>Blog Application</h1>
                  <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
                </BlogHeader>
                <PostForm />
                <hr />
                <PostList />
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
