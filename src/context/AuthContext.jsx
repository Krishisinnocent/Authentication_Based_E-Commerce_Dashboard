import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AuthContext = createContext();
export { AuthContext };

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('currentUser');
        const sessionExpiry = localStorage.getItem('sessionExpiry');
        if (storedUser && sessionExpiry && new Date().getTime() < parseInt(sessionExpiry)) {
            return JSON.parse(storedUser);
        }
        return null;
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const logout = React.useCallback(() => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('sessionExpiry');
        setUser(null);
        toast.success('Logged out successfully');
        navigate('/login');
    }, [navigate]);

    useEffect(() => {
        const sessionExpiry = localStorage.getItem('sessionExpiry');
        let timer;
        if (user && sessionExpiry) {
            const remainingTime = parseInt(sessionExpiry) - new Date().getTime();
            if (remainingTime > 0) {
                timer = setTimeout(logout, remainingTime);
            } else {
                timer = setTimeout(logout, 0);
            }
        }
        const loadingTimer = setTimeout(() => setLoading(false), 0);
        return () => {
            if (timer) clearTimeout(timer);
            clearTimeout(loadingTimer);
        };
    }, [user, logout]);

    const register = (userData) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === userData.email)) {
            toast.error('User already exists');
            return false;
        }
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        toast.success('Registration successful! Please login.');
        return true;
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const expiry = new Date().getTime() + 5 * 60 * 1000; // 5 minutes
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            localStorage.setItem('sessionExpiry', expiry.toString());
            setUser(foundUser);
            toast.success(`Welcome back, ${foundUser.name}!`);
            navigate('/dashboard');
            
            // Set timeout for auto-logout
            setTimeout(logout, 5 * 60 * 1000);
            return true;
        } else {
            toast.error('Invalid email or password');
            return false;
        }
    };

    const updateProfile = (updatedData) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.email === user.email);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updatedData };
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
            setUser(users[userIndex]);
            toast.success('Profile updated successfully');
            return true;
        }
        return false;
    };

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};
