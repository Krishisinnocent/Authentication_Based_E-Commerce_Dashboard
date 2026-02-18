import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = register({ name, email, password });
        if (success) {
            navigate('/login');
        }
    };

    return (
        <div className="bg-bg-card p-8 rounded-2xl shadow-xl w-full max-w-md border border-border-custom">
            <div className="flex flex-col items-center mb-8">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <UserPlus className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-text-primary tracking-tight">Register</h2>
                <p className="text-text-secondary mt-2">Create your account</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Full Name</label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border-custom bg-bg-muted focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border-custom bg-bg-muted focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="your@email.com"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border-custom bg-bg-muted focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="••••••••"
                        required
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/30 mt-2"
                >
                    Register
                </button>
            </form>
            
            <p className="text-center mt-6 text-text-secondary">
                Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Login</Link>
            </p>
        </div>
    );
};

export default Register;
