import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { createPostRequest } from "../features/posts/postsSlice";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  min-height: 100px;
`;

const Button = styled.button`
  padding: 12px;
  background: #4cafef;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.3s;

  &:hover {
    background: #0077cc;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

function PostForm() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.posts);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createPostRequest({ title, content, user_id: 1 }));
    setTitle("");
    setContent("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2>Create New Post</h2>
      <Input
        type="text"
        placeholder="Enter post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <TextArea
        placeholder="Enter post content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Post"}
      </Button>
    </Form>
  );
}

export default PostForm;
