function LoadingSpinner({ fullScreen = false, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-16 w-16',
    lg: 'h-24 w-24',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm z-50">
        <div className="flex flex-col items-center space-y-4">
          <div className={`${sizeClasses[size]} spinner border-t-primary-500 border-r-secondary-500`}></div>
          <p className="text-gray-700 dark:text-gray-300 font-medium">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-8">
      <div className={`${sizeClasses[size]} spinner border-t-primary-500 border-r-secondary-500`}></div>
    </div>
  );
}

export default LoadingSpinner;
