import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/common/LoadingSpinner';
import { checkAuth } from './store/slices/authSlice';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AIAgent from './components/ai/AIAgent';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Features = lazy(() => import('./pages/Features'));
const Beneficiaries = lazy(() => import('./pages/Beneficiaries'));
const Content = lazy(() => import('./pages/Content'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Locations = lazy(() => import('./pages/Locations'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const LiveSession = lazy(() => import('./pages/LiveSession'));
const Subscriptions = lazy(() => import('./pages/Subscriptions'));
const EleveDashboard = lazy(() => import('./pages/dashboards/EleveDashboard'));
const ParentDashboard = lazy(() => import('./pages/dashboards/ParentDashboard'));
const EnseignantDashboard = lazy(() => import('./pages/dashboards/EnseignantDashboard'));
const AdminDashboard = lazy(() => import('./pages/dashboards/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <>
      <Suspense fallback={<LoadingSpinner fullScreen />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="features" element={<Features />} />
            <Route path="beneficiaries" element={<Beneficiaries />} />
            <Route path="content" element={<Content />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="locations" element={<Locations />} />
            <Route path="subscriptions" element={<Subscriptions />} />
            
            {/* Auth Routes */}
            <Route 
              path="login" 
              element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
            />
            <Route 
              path="register" 
              element={user ? <Navigate to="/dashboard" replace /> : <Register />} 
            />

            {/* Courses */}
            <Route path="courses" element={<Courses />} />
            <Route 
              path="courses/:id" 
              element={
                <ProtectedRoute>
                  <CourseDetail />
                </ProtectedRoute>
              } 
            />

            {/* Live Sessions */}
            <Route 
              path="live/:id" 
              element={
                <ProtectedRoute>
                  <LiveSession />
                </ProtectedRoute>
              } 
            />

            {/* Dashboard Routes - Role-based */}
            <Route 
              path="dashboard" 
              element={
                <ProtectedRoute>
                  {user?.role === 'ELEVE' && <Navigate to="/dashboard/eleve" replace />}
                  {user?.role === 'PARENT' && <Navigate to="/dashboard/parent" replace />}
                  {user?.role === 'ENSEIGNANT' && <Navigate to="/dashboard/enseignant" replace />}
                  {user?.role === 'ADMIN' && <Navigate to="/dashboard/admin" replace />}
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="dashboard/eleve" 
              element={
                <ProtectedRoute allowedRoles={['ELEVE']}>
                  <EleveDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="dashboard/parent" 
              element={
                <ProtectedRoute allowedRoles={['PARENT']}>
                  <ParentDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="dashboard/enseignant" 
              element={
                <ProtectedRoute allowedRoles={['ENSEIGNANT']}>
                  <EnseignantDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="dashboard/admin" 
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>

      {/* AI Agent - Show only for logged-in students */}
      {user && user.role === 'ELEVE' && <AIAgent />}
    </>
  );
}

export default App;
