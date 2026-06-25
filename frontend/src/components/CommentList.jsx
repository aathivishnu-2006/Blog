import { useAuth } from '../context/AuthContext';

const CommentList = ({ comments, onDelete }) => {
  const { user } = useAuth();

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <div key={comment._id} className="comment-item">
          <div className="comment-header">
            <strong>{comment.user?.name || 'User'}</strong>
            <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
          </div>
          <p>{comment.text}</p>
          {user && user.id === comment.user?._id && (
            <button className="btn btn-danger small" onClick={() => onDelete(comment._id)}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default CommentList;
