import { useState } from 'react';
import { Heart, MessageCircle, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Card from '../common/Card';
import Button from '../common/Button';
import CommentSection from '../comment/CommentSection';

const PostCard = ({ post, onEdit, onDelete, onLike, onUnlike }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  // Debug log
  console.log('PostCard received post:', post);
  console.log('Post image:', post.image);
  console.log('Post image_url:', post.image_url);
  console.log('Current user:', user);

  const isOwner = user?.id === (post.userId || post.user_id);
  const isLiked = post.isLiked || false;
  const likeCount = post.likeCount || 0;

  // Handle missing data gracefully
  if (!post) {
    return <div className="bg-red-100 p-4 rounded">Error: No post data</div>;
  }

  const handleLikeToggle = async () => {
    setIsLiking(true);
    try {
      if (isLiked) {
        await onUnlike(post.id);
      } else {
        await onLike(post.id);
      }
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-start space-x-3">
        {/* Avatar */}
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
          {(post.userName || post.user?.name || post.profiles?.username || 'U')?.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-900">
                {post.userName || post.user?.name || post.profiles?.username || 'Unknown User'}
              </h3>
              <p className="text-sm text-gray-500">
                {post.createdAt || post.created_at ? new Date(post.createdAt || post.created_at).toLocaleDateString() : 'Unknown date'}
              </p>
            </div>

            {isOwner && (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                    <button
                      onClick={() => {
                        onEdit(post);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        onDelete(post.id);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-left text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="mb-4">
            {post.content && (
              <p className="text-gray-900 whitespace-pre-wrap mb-3">{post.content}</p>
            )}
            
            {/* Image */}
            {(post.image || post.image_url) && (
              <div className="rounded-lg overflow-hidden">
                <img
                  src={(post.image || post.image_url).startsWith('http') ? (post.image || post.image_url) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${post.image || post.image_url}`}
                  alt="Post image"
                  className="w-full max-h-96 object-cover cursor-pointer hover:opacity-95 transition-opacity"
                  onClick={() => window.open((post.image || post.image_url).startsWith('http') ? (post.image || post.image_url) : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${post.image || post.image_url}`, '_blank')}
                  onError={(e) => {
                    console.error('Failed to load image:', post.image || post.image_url);
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLikeToggle}
              disabled={isLiking}
              className={`space-x-2 ${isLiked ? 'text-red-500' : 'text-gray-600'}`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likeCount}</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="space-x-2 text-gray-600"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{post.commentCount || 0}</span>
            </Button>
          </div>

          {/* Comments Section */}
          {showComments && <CommentSection postId={post.id} />}
        </div>
      </div>
    </Card>
  );
};

export default PostCard;
