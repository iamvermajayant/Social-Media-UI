const Skeleton = ({ className = '', variant = 'default' }) => {
  const variants = {
    default: 'bg-gray-200',
    circle: 'bg-gray-200 rounded-full',
    text: 'bg-gray-200 rounded h-4',
  };

  return (
    <div className={`animate-pulse ${variants[variant]} ${className}`} />
  );
};

export const PostSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start space-x-3">
        <Skeleton variant="circle" className="w-10 h-10" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="flex space-x-4 pt-2">
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-8 w-16" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
