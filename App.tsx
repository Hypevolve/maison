import React from 'react';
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
import { AdminLayout } from './components/AdminLayout';
import { Login } from './pages/Admin/Login';
import { PostList } from './pages/Admin/Blog/PostList';
import { PostEditor } from './pages/Admin/Blog/PostEditor';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Lazy load debug dashboard to not bloat main bundle
const DebugDashboard = React.lazy(() => import('./pages/Admin/DebugDashboard'));

import { ErrorBoundary } from './components/ErrorBoundary';
import { CustomCursor } from './components/CustomCursor';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CustomCursor />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="journal" element={<Blog />} />
            <Route path="journal/:slug" element={<BlogDetail />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<PostList />} />
            <Route path="content" element={<PostList />} />
            <Route path="content/new" element={<PostEditor />} />
            <Route path="content/edit/:id" element={<PostEditor />} />
          </Route>

          {/* Hidden Debug Route */}
          <Route path="/admin/debug" element={<React.Suspense fallback={<div>Loading...</div>}><DebugDashboard /></React.Suspense>} />
        </Routes>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;