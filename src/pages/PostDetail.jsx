import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { POSTS } from './PostList';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div>
        <h2>Article not found</h2>
        <button onClick={() => navigate('/')}>Go to Home</button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '15px', cursor: 'pointer' }}>
        Back
      </button>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
