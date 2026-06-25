import { useEffect, useState } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/posts');
        setPosts(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <section className="hero">
        <h1>Welcome to the Blog Platform</h1>
        <p>Read, write, and discuss amazing posts with the community.</p>
      </section>
      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Home;
