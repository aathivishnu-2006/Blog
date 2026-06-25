import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateBlog = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  return (
    <div className="container form-page">
      <h2>Create Blog</h2>
      {error ? <p className="error">{error}</p> : null}
      <form onSubmit={handleSubmit} className="form-card">
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea rows="8" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button className="btn btn-primary">Publish</button>
      </form>
    </div>
  );
};

export default CreateBlog;
