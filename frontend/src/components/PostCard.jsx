import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <div className="card">
      {post.image ? <img src={`http://localhost:5000${post.image}`} alt={post.title} className="card-image" /> : null}
      <div className="card-body">
        <h3>{post.title}</h3>
        <p>{post.content.slice(0, 140)}{post.content.length > 140 ? '...' : ''}</p>
        <div className="card-meta">
          <span>By {post.author?.name || 'Unknown'}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <Link to={`/posts/${post._id}`} className="btn btn-primary">Read More</Link>
      </div>
    </div>
  );
};

export default PostCard;
