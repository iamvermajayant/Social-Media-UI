import { useAuth } from '../../context/AuthContext';

const AuthDebug = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const token = localStorage.getItem('token');

  // Only show in development
  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-75 text-white p-3 rounded-lg text-xs max-w-xs z-50">
      <div className="font-bold mb-2">Auth Debug</div>
      <div>Loading: {loading ? 'Yes' : 'No'}</div>
      <div>Authenticated: {isAuthenticated ? 'Yes' : 'No'}</div>
      <div>User: {user ? user.name || user.email || 'Unknown' : 'None'}</div>
      <div>Token: {token ? 'Present' : 'None'}</div>
      <div className="mt-2 text-xs opacity-75">
        Check browser console for API responses
      </div>
    </div>
  );
};

export default AuthDebug;