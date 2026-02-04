import React, { Suspense } from 'react';
// Optimized font imports: reduced from 13 to 6 weights for better FCP
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/montserrat/300.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';

import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PublicLayout } from './components/PublicLayout';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';
import CustomCursor from './components/CustomCursor';

// Lazy load ALL admin components to prevent loading 190KB+ on homepage
const AdminLayout = React.lazy(() => import('./components/AdminLayout').then(m => ({ default: m.AdminLayout })));
const Login = React.lazy(() => import('./pages/Admin/Login').then(m => ({ default: m.Login })));
const PostList = React.lazy(() => import('./pages/Admin/Blog/PostList').then(m => ({ default: m.PostList })));
const PostEditor = React.lazy(() => import('./pages/Admin/Blog/PostEditor').then(m => ({ default: m.PostEditor })));
const DebugDashboard = React.lazy(() => import('./pages/Admin/DebugDashboard'));

// Loading fallback for admin routes
const AdminLoading = () => (
  <div className="min-h-screen bg-maison-dark flex items-center justify-center">
    <div className="text-maison-gold">Loading...</div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <CustomCursor />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="journal" element={<Blog />} />
          <Route path="journal/:slug" element={<BlogDetail />} />
        </Route>

        {/* Admin Routes - All lazy loaded */}
        <Route path="/admin/login" element={<Suspense fallback={<AdminLoading />}><Login /></Suspense>} />
        <Route path="/admin" element={<Suspense fallback={<AdminLoading />}><AdminLayout /></Suspense>}>
          <Route index element={<Suspense fallback={<AdminLoading />}><PostList /></Suspense>} />
          <Route path="content" element={<Suspense fallback={<AdminLoading />}><PostList /></Suspense>} />
          <Route path="content/new" element={<Suspense fallback={<AdminLoading />}><PostEditor /></Suspense>} />
          <Route path="content/edit/:id" element={<Suspense fallback={<AdminLoading />}><PostEditor /></Suspense>} />
        </Route>

        {/* Hidden Debug Route */}
        <Route path="/admin/debug" element={<Suspense fallback={<AdminLoading />}><DebugDashboard /></Suspense>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;