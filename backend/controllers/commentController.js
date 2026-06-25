const Comment = require('../models/Comment');

const getCommentsByPost = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
};

const createComment = async (req, res, next) => {
  try {
    const { text, post } = req.body;

    if (!text || !post) {
      return res.status(400).json({ message: 'Comment text and post are required' });
    }

    const comment = await Comment.create({ text, post, user: req.user._id });
    const populatedComment = await Comment.findById(comment._id).populate('user', 'name');

    res.status(201).json(populatedComment);
  } catch (error) {
    next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own comments' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCommentsByPost, createComment, deleteComment };
