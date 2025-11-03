import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../../store/slices/dashboardSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';

function EnseignantDashboard() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user?.role) {
      dispatch(fetchDashboardData(user.role.toLowerCase()));
    }
  }, [dispatch, user]);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">Dashboard Enseignant</h1>
          <p className="text-gray-600 dark:text-gray-400">Bienvenue {user?.nom}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Statistiques</h3>
            <p className="text-3xl font-black text-primary-600">{data?.stats?.totalCourses || 0}</p>
            <p className="text-sm text-gray-600">Cours</p>
          </div>
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Points</h3>
            <p className="text-3xl font-black text-secondary-600">{user?.points || 0}</p>
            <p className="text-sm text-gray-600">Points gagnés</p>
          </div>
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Badges</h3>
            <p className="text-3xl font-black text-yellow-600">{user?.badges?.length || 0}</p>
            <p className="text-sm text-gray-600">Badges obtenus</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnseignantDashboard;
