import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Profile = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');
      const myPosts = res.data.filter((post) => post.author?._id === user?.id || post.author?.id === user?.id);
      setPosts(myPosts);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container profile-page">
      <h2>Welcome, {user?.name}</h2>
      <p>{user?.email}</p>
      <Link to="/create" className="btn btn-primary">Create New Blog</Link>
      <div className="profile-posts">
        {posts.map((post) => (
          <div key={post._id} className="card">
            <div className="card-body">
              <h3>{post.title}</h3>
              <p>{post.content.slice(0, 100)}</p>
              <div className="actions">
                <Link to={`/edit/${post._id}`} className="btn btn-secondary">Edit</Link>
                <button className="btn btn-danger" onClick={() => handleDelete(post._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
