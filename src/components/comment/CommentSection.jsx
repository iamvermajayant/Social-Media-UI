import { useState, useEffect } from 'react';
import { commentService } from '../../services/commentService';
import CommentItem from './CommentItem';
import Button from '../common/Button';
import Loader from '../common/Loader';
import EmptyState from '../common/EmptyState';
import { MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const data = await commentService.getComments(postId);
      setComments(data.comments || []);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const data = await commentService.createComment(postId, { content: newComment });
      setComments([data.comment, ...comments]);
      setNewComment('');
      toast.success('Comment added');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = async (commentId, content) => {
    try {
      const data = await commentService.updateComment(commentId, { content });
      setComments(comments.map(c => c.id === commentId ? data.comment : c));
      toast.success('Comment updated');
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      setComments(comments.filter(c => c.id !== commentId));
      toast.success('Comment deleted');
    } catch (error) {
      // Error handled by interceptor
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      {/* Add Comment Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button type="submit" loading={submitting} disabled={!newComment.trim()}>
            Post
          </Button>
        </div>
      </form>

      {/* Comments List */}
      {loading ? (
        <div className="py-4">
          <Loader />
        </div>
      ) : comments.length === 0 ? (
        <EmptyState
          icon={MessageCircle}
          title="No comments yet"
          description="Be the first to comment"
        />
      ) : (
        <div className="space-y-3">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
