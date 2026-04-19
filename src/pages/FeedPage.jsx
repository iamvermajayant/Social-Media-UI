import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { postService } from '../services/postService';
import { likeService } from '../services/likeService';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/post/PostCard';
import CreatePostModal from '../components/post/CreatePostModal';
import Button from '../components/common/Button';
import { PostSkeleton } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import toast from 'react-hot-toast';

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const { handleApiError } = useAuth();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await postService.getPosts();
      console.log('Fetch posts response:', data); // Debug log
      
      // Handle different possible response structures
      const postsArray = data.posts || data.post || data.data || data || [];
      
      // Ensure it's always an array
      const finalPosts = Array.isArray(postsArray) ? postsArray : [postsArray];
      setPosts(finalPosts);
    } catch (error) {
      if (!handleApiError(error)) {
        console.error('Failed to fetch posts:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      // Handle both FormData (with images) and regular objects
      let data;
      if (postData instanceof FormData) {
        // For image uploads, we need to send FormData
        data = await postService.createPost(postData);
      } else {
        // For text-only posts
        data = await postService.createPost(postData);
      }
      
      console.log('Create post response:', data); // Debug log
      
      // Handle different possible response structures
      const newPost = data.post || data.data || data;
      
      if (newPost && typeof newPost === 'object') {
        setPosts(prevPosts => [newPost, ...prevPosts]);
        toast.success('Post created successfully');
      } else {
        console.error('No post data in response:', data);
        // Fallback: refresh the posts list
        await fetchPosts();
        toast.success('Post created successfully');
      }
    } catch (error) {
      if (!handleApiError(error)) {
        console.error('Failed to create post:', error);
        toast.error('Failed to create post');
      }
    }
  };

  const handleEditPost = async (postData) => {
    try {
      const data = await postService.updatePost(editingPost.id, postData);
      setPosts(posts.map(p => p.id === editingPost.id ? data.post : p));
      setEditingPost(null);
      toast.success('Post updated successfully');
    } catch (error) {
      if (!handleApiError(error)) {
        console.error('Failed to update post:', error);
        toast.error('Failed to update post');
      }
    }
  };

  const handleDeletePost = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    try {
      await postService.deletePost(postId);
      setPosts(posts.filter(p => p.id !== postId));
      toast.success('Post deleted successfully');
    } catch (error) {
      if (!handleApiError(error)) {
        console.error('Failed to delete post:', error);
        toast.error('Failed to delete post');
      }
    }
  };

  const handleLikePost = async (postId) => {
    // Optimistic update
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isLiked: true, likeCount: (p.likeCount || 0) + 1 }
        : p
    ));

    try {
      await likeService.likePost(postId);
    } catch (error) {
      // Revert on error
      setPosts(posts.map(p => 
        p.id === postId 
          ? { ...p, isLiked: false, likeCount: Math.max((p.likeCount || 1) - 1, 0) }
          : p
      ));
      
      if (!handleApiError(error)) {
        console.error('Failed to like post:', error);
      }
    }
  };

  const handleUnlikePost = async (postId) => {
    // Optimistic update
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, isLiked: false, likeCount: Math.max((p.likeCount || 1) - 1, 0) }
        : p
    ));

    try {
      await likeService.unlikePost(postId);
    } catch (error) {
      // Revert on error
      setPosts(posts.map(p => 
        p.id === postId 
          ? { ...p, isLiked: true, likeCount: (p.likeCount || 0) + 1 }
          : p
      ));
      
      if (!handleApiError(error)) {
        console.error('Failed to unlike post:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Create Post Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Feed</h1>
        <Button onClick={() => setShowCreateModal(true)} className="space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Post</span>
        </Button>
      </div>

      {/* Posts */}
      {loading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="No posts yet"
          description="Be the first to share something with the community"
          action={
            <Button onClick={() => setShowCreateModal(true)}>
              Create your first post
            </Button>
          }
        />
      ) : (
        <div className="space-y-6">
          {/* Debug info */}
          <div className="bg-yellow-100 p-3 rounded-lg text-sm">
            <strong>Debug:</strong> Found {posts.length} posts
          </div>
          
          {posts.map((post, index) => {
            console.log(`Rendering post ${index}:`, post); // Debug log
            return (
              <PostCard
                key={post.id || index}
                post={post}
                onEdit={setEditingPost}
                onDelete={handleDeletePost}
                onLike={handleLikePost}
                onUnlike={handleUnlikePost}
              />
            );
          })}
        </div>
      )}

      {/* Create/Edit Post Modal */}
      <CreatePostModal
        isOpen={showCreateModal || !!editingPost}
        onClose={() => {
          setShowCreateModal(false);
          setEditingPost(null);
        }}
        onSubmit={editingPost ? handleEditPost : handleCreatePost}
        initialData={editingPost}
      />
    </div>
  );
};

export default FeedPage;