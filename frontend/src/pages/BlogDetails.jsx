import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import CommentBox from '../components/CommentBox';
import CommentList from '../components/CommentList';
import { useAuth } from '../context/AuthContext';

const BlogDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const { user } = useAuth();

  const fetchPost = async () => {
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${id}`);
      setComments(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const handleCommentSubmit = async (text) => {
    if (!user) return;
    setCommentLoading(true);
    try {
      const res = await api.post('/comments', { text, post: id });
      setComments((prev) => [res.data, ...prev]);
    } catch (error) {
      console.error(error);
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      setComments((prev) => prev.filter((comment) => comment._id !== commentId));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading || !post) return <Loader />;

  return (
    <div className="container detail-page">
      <h1>{post.title}</h1>
      <div className="detail-meta">
        <span>By {post.author?.name}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      {post.image ? <img src={`http://localhost:5000${post.image}`} alt={post.title} className="detail-image" /> : null}
      <p>{post.content}</p>

      <div className="comments-section">
        <h3>Comments</h3>
        {user ? <CommentBox onSubmit={handleCommentSubmit} loading={commentLoading} /> : <p>Please login to comment.</p>}
        <CommentList comments={comments} onDelete={handleDeleteComment} />
      </div>
    </div>
  );
};

export default BlogDetails;
