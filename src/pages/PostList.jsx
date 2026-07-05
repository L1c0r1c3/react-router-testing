import React from 'react';
import { Link } from 'react-router-dom';

export const POSTS = [
  { id: '1', title: 'Learning React Router', content: 'React Router is the standard library for routing in React applications.' },
  { id: '2', title: 'What is New in React 19', content: 'React 19 introduces many exciting features, including new hooks and server components.' },
  { id: '3', title: 'Web Development Tips', content: 'Write clean code, build accessible user interfaces, and practice constantly.' }
];

export default function PostList() {
  return (
    <div>
      <h1>Article List</h1>
      <ul>
        {POSTS.map(post => (
          <li key={post.id} style={{ margin: '10px 0' }}>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
