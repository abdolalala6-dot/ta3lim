import { Link } from 'react-router-dom';
import { HomeIcon } from '@heroicons/react/24/outline';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-black text-primary-500">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          الصفحة غير موجودة
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          عذراً، الصفحة التي تبحث عنها غير متوفرة
        </p>
        <Link to="/" className="btn-primary inline-flex items-center space-x-2 space-x-reverse">
          <HomeIcon className="h-5 w-5" />
          <span>العودة للرئيسية</span>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
