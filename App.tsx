import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { Home, Calendar, Briefcase, User, ShieldCheck, Menu, X, LogIn } from 'lucide-react';

// Pages
import HomePage from './pages/Home';
import BookingPage from './pages/Booking';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminSettings from './pages/AdminSettings';

// Admin Protection Wrapper
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = sessionStorage.getItem('isAdmin') === 'true';
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" />;
};

// Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isAdmin = sessionStorage.getItem('isAdmin') === 'true';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Auto-close menu on route change
  useEffect(() => {
    closeMenu();
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-brand-primary text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <ShieldCheck className="h-8 w-8 text-white" />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">ProPublic</span>
                <span className="text-xs text-blue-200 font-light tracking-wider">ADVISOR</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="hover:text-blue-200 transition font-medium text-sm">Home</Link>
              <Link to="/book" className="hover:text-blue-200 transition font-medium text-sm">Book Consultation</Link>
              {isAdmin && (
                <>
                  <Link to="/admin/dashboard" className="hover:text-blue-200 transition font-medium text-sm">Dashboard</Link>
                  <Link to="/admin/settings" className="hover:text-blue-200 transition font-medium text-sm">Settings</Link>
                </>
              )}
            </nav>

            {/* CTA / Admin Button */}
            <div className="hidden md:flex items-center space-x-4">
               {!isAdmin ? (
                 <Link to="/book" className="bg-white text-brand-primary px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-50 transition shadow-sm">
                   Book Now
                 </Link>
               ) : (
                 <button onClick={() => {
                   sessionStorage.removeItem('isAdmin');
                   window.location.reload();
                 }} className="text-sm text-blue-200 hover:text-white flex items-center gap-1">
                   Logout
                 </button>
               )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-white hover:text-blue-200 focus:outline-none">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-primary border-t border-blue-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800">Home</Link>
              <Link to="/book" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800">Book Consultation</Link>
              {isAdmin && (
                <>
                  <Link to="/admin/dashboard" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800">Dashboard</Link>
                  <Link to="/admin/settings" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800">Settings</Link>
                </>
              )}
               {!isAdmin ? (
                 <Link to="/admin/login" className="block px-3 py-2 text-sm text-blue-300 mt-4">Admin Login</Link>
               ) : (
                  <button onClick={() => {
                   sessionStorage.removeItem('isAdmin');
                   window.location.reload();
                 }} className="block w-full text-left px-3 py-2 text-sm text-blue-300">
                   Logout
                 </button>
               )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <ShieldCheck className="h-6 w-6 text-white" />
                <span className="font-bold text-xl text-white">ProPublic Advisor</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Expert guidance for navigating Moroccan public procurement markets. We ensure compliance, strategy, and success for your bids.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><Link to="/book" className="hover:text-white transition">Book Consultation</Link></li>
                <li><Link to="/admin/login" className="hover:text-white transition">Admin Access</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>Casablanca, Morocco</li>
                <li>contact@propublic.ma</li>
                <li>+212 522 00 00 00</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} ProPublic Advisor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;