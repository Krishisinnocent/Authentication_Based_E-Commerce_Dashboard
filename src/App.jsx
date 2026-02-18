import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    return children;
};

const App = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-bg-main text-text-primary transition-colors duration-300">
            {user && <Navbar />}
            <div className="flex flex-1 overflow-hidden">
                {user && <Sidebar />}
                <main className={`flex-1 overflow-y-auto p-4 md:p-6 ${user ? '' : 'flex items-center justify-center h-screen'}`}>
                    <Routes>
                        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
                        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
                        
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/products" element={
                            <ProtectedRoute>
                                <Products />
                            </ProtectedRoute>
                        } />
                        <Route path="/cart" element={
                            <ProtectedRoute>
                                <Cart />
                            </ProtectedRoute>
                        } />
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        } />
                        
                        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default App;
