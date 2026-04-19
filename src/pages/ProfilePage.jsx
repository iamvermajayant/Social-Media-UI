import { useState, useEffect } from 'react';
import { User, Users, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { postService } from '../services/postService';
import { followService } from '../services/followService';
import PostCard from '../components/post/PostCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { PostSkeleton } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';

const ProfilePage = () => {
  const { user } = useAuth();
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const [postsData, followersData, followingData] = await Promise.all([
        postService.getPosts(), // Filter by user on backend
        followService.getFollowers(user.id),
        followService.getFollowing(user.id),
      ]);

      // Filter posts by current user (if backend doesn't filter)
      const filteredPosts = postsData.posts?.filter(post => post.userId === user.id) || [];
      setUserPosts(filteredPosts);
      setFollowers(followersData.followers || []);
      setFollowing(followingData.following || []);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: 'Posts', value: userPosts.length },
    { label: 'Followers', value: followers.length },
    { label: 'Following', value: following.length },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
            <p className="text-gray-600">{user?.email}</p>
            
            <div className="flex space-x-6 mt-4">
              {stats.map((stat) => (
                <button
                  key={stat.label}
                  onClick={() => {
                    if (stat.label === 'Followers') setShowFollowersModal(true);
                    if (stat.label === 'Following') setShowFollowingModal(true);
                  }}
                  className="text-center hover:bg-gray-50 p-2 rounded-lg transition-colors"
                >
                  <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* User Posts */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Posts</h2>
        
        {loading ? (
          <div className="space-y-6">
            {[...Array(2)].map((_, i) => (
              <PostSkeleton key={i} />
            ))}
          </div>
        ) : userPosts.length === 0 ? (
          <EmptyState
            icon={User}
            title="No posts yet"
            description="Share your thoughts with the community"
          />
        ) : (
          <div className="space-y-6">
            {userPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onEdit={() => {}} // Handle edit
                onDelete={() => {}} // Handle delete
                onLike={() => {}} // Handle like
                onUnlike={() => {}} // Handle unlike
              />
            ))}
          </div>
        )}
      </div>

      {/* Followers Modal */}
      <Modal
        isOpen={showFollowersModal}
        onClose={() => setShowFollowersModal(false)}
        title="Followers"
      >
        {followers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No followers yet"
            description="Share great content to attract followers"
          />
        ) : (
          <div className="space-y-3">
            {followers.map((follower) => (
              <div key={follower.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {follower.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{follower.name}</h3>
                    <p className="text-sm text-gray-600">{follower.email}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Following Modal */}
      <Modal
        isOpen={showFollowingModal}
        onClose={() => setShowFollowingModal(false)}
        title="Following"
      >
        {following.length === 0 ? (
          <EmptyState
            icon={UserPlus}
            title="Not following anyone"
            description="Discover and follow interesting people"
          />
        ) : (
          <div className="space-y-3">
            {following.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {/* Handle unfollow */}}
                >
                  Unfollow
                </Button>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProfilePage;