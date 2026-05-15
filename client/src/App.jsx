import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Results from './pages/Results';
import Auth from './pages/Auth';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Diseases from './pages/Diseases';
import Careers from './pages/Careers';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import AdminRoute from './components/auth/AdminRoute';
import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import PredictionsTable from './pages/admin/PredictionsTable';


import { useAuth } from './context/AuthContext';

function App() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-secondary font-bold text-primary">Loading AgroMate...</div>;
    }

    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-secondary">
                <Navbar isAuthenticated={isAuthenticated} />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/login" element={<Auth />} />
                        <Route path="/register" element={<Auth />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/how-it-works" element={<HowItWorks />} />
                        <Route path="/diseases" element={<Diseases />} />
                        <Route path="/careers" element={<Careers />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<TermsOfService />} />
                        <Route path="/cookies" element={<CookiePolicy />} />


                        {/* Protected Routes */}
                        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
                        <Route path="/history" element={isAuthenticated ? <History /> : <Navigate to="/login" />} />
                        <Route path="/results/:id" element={isAuthenticated ? <Results /> : <Navigate to="/login" />} />

                        {/* Admin Routes */}
                        <Route element={<AdminRoute />}>
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/admin/users" element={<UserManagement />} />
                            <Route path="/admin/history" element={<PredictionsTable />} />
                        </Route>

                        {/* Redirect to home for any unknown page */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}


export default App;
