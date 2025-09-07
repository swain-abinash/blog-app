import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchPostsRequest, deletePostRequest } from "../features/posts/postsSlice";

const PostContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PostCard = styled.div`
  padding: 16px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.08);
`;

const Title = styled.h3`
  margin: 0 0 8px;
  color: #222;
`;

const Content = styled.p`
  color: #555;
  margin-bottom: 10px;
`;

const User = styled.small`
  color: #888;
  display: block;
  margin-bottom: 10px;
`;

const DeleteButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #c0392b;
  }
`;

function PostList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPostsRequest());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      dispatch(deletePostRequest(id));
    }
  };

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>All Posts</h2>
      {items.length === 0 ? (
        <p>No posts available</p>
      ) : (
        <PostContainer>
          {items.map((post) => (
            <PostCard key={post.id}>
              <Title>{post.title}</Title>
              <Content>{post.content}</Content>
              <User>👤 User: {post.user_id}</User>
              <DeleteButton onClick={() => handleDelete(post.id)}>
                🗑 Delete
              </DeleteButton>
            </PostCard>
          ))}
        </PostContainer>
      )}
    </div>
  );
}

export default PostList;
