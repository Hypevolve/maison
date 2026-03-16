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
import { CartProvider } from './contexts/CartContext';
import { Toaster } from 'sonner';
import { PublicLayout } from './components/PublicLayout';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './pages/Admin/Login';
import { PostList } from './pages/Admin/Blog/PostList';
import { PostEditor } from './pages/Admin/Blog/PostEditor';

// Lazy load admin shop pages
const Dashboard = React.lazy(() => import('./pages/Admin/Dashboard').then(m => ({ default: m.Dashboard })));
const OrderList = React.lazy(() => import('./pages/Admin/Orders/OrderList').then(m => ({ default: m.OrderList })));
const ProductList = React.lazy(() => import('./pages/Admin/Products/ProductList').then(m => ({ default: m.ProductList })));
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Checkout } from './pages/Checkout';
import { CheckoutSuccess } from './pages/CheckoutSuccess';
import { CheckoutCancel } from './pages/CheckoutCancel';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { CookiePolicy } from './pages/CookiePolicy';

// Lazy load debug dashboard to not bloat main bundle
const DebugDashboard = React.lazy(() => import('./pages/Admin/DebugDashboard'));

import { ErrorBoundary } from './components/ErrorBoundary';
import { CustomCursor } from './components/CustomCursor';
import { AnalyticsTracker } from './components/AnalyticsTracker';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <CustomCursor />
          <AnalyticsTracker />
          <Toaster 
            position="bottom-right" 
            theme="dark" 
            toastOptions={{
              className: 'font-serif tracking-wide',
              style: {
                background: '#1C120F',
                color: '#F7F2EA',
                borderColor: 'rgba(230, 198, 139, 0.2)'
              }
            }}
          />
          <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="journal" element={<Blog />} />
            <Route path="journal/:slug" element={<BlogDetail />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="checkout/success" element={<CheckoutSuccess />} />
            <Route path="checkout/cancel" element={<CheckoutCancel />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-of-service" element={<TermsOfService />} />
            <Route path="cookie-policy" element={<CookiePolicy />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<React.Suspense fallback={<div className="min-h-screen bg-maison-dark" />}><Dashboard /></React.Suspense>} />
            <Route path="content" element={<PostList />} />
            <Route path="content/new" element={<PostEditor />} />
            <Route path="content/edit/:id" element={<PostEditor />} />
            <Route path="orders" element={<React.Suspense fallback={<div className="min-h-screen bg-maison-dark" />}><OrderList /></React.Suspense>} />
            <Route path="products" element={<React.Suspense fallback={<div className="min-h-screen bg-maison-dark" />}><ProductList /></React.Suspense>} />
          </Route>

          {/* Hidden Debug Route */}
          <Route path="/admin/debug" element={<React.Suspense fallback={<div>Loading...</div>}><DebugDashboard /></React.Suspense>} />
        </Routes>
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;