import React, { useLayoutEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminProductForm } from './pages/AdminProductForm';
import { ThemeProvider } from './context/ThemeContext';

// Helper to scroll to top on route change
const ScrollToTop = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  useLayoutEffect(() => {
    document.documentElement.scrollTo(0, 0);
  }, [location.pathname]);
  return <>{children}</>;
};

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* Admin Routes - Login changed to /akses */}
            <Route path="/akses" element={<AdminLogin />} />
            
            {/* Protected Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/new" element={<AdminProductForm />} />
            <Route path="/admin/edit/:id" element={<AdminProductForm />} />
          </Routes>
        </ScrollToTop>
      </Router>
    </ThemeProvider>
  );
};

export default App;