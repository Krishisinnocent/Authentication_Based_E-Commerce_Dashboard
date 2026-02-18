import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { User, Mail, Lock, Save, Camera } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState(user?.password || '');
    const [isEditing, setIsEditing] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = updateProfile({ name, email, password });
        if (success) {
            setIsEditing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tight text-text-primary">Profile Settings</h1>
                <p className="text-text-secondary mt-1">Manage your account information and security.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-bg-card rounded-3xl border border-border-custom p-8 text-center shadow-xl">
                        <div className="relative inline-block mb-6">
                            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center border-4 border-bg-card shadow-2xl overflow-hidden">
                                <User className="w-16 h-16 text-primary" />
                            </div>
                            <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-bg-card hover:bg-primary-hover transition-colors">
                                <Camera className="w-5 h-5" />
                            </button>
                        </div>
                        <h3 className="text-2xl font-bold text-text-primary">{user?.name}</h3>
                        <p className="text-text-secondary">{user?.email}</p>
                        <div className="mt-6 pt-6 border-t border-border-custom">
                            <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Member Since</p>
                            <p className="text-text-primary font-medium">February 2026</p>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="bg-bg-card rounded-3xl border border-border-custom p-8 shadow-xl">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-text-primary">Personal Details</h3>
                            <button 
                                onClick={() => setIsEditing(!isEditing)}
                                className={`px-6 py-2 rounded-xl font-bold transition-all ${isEditing ? 'bg-bg-muted text-text-secondary' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                            >
                                {isEditing ? 'Cancel' : 'Edit Profile'}
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="group">
                                    <label className="flex items-center gap-2 text-sm font-bold text-text-secondary mb-2 group-focus-within:text-primary transition-colors">
                                        <User className="w-4 h-4" />
                                        Full Name
                                    </label>
                                    <input 
                                        type="text" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        disabled={!isEditing}
                                        className="w-full px-5 py-4 rounded-2xl bg-bg-muted border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed font-medium text-text-primary"
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-sm font-bold text-text-secondary mb-2 group-focus-within:text-primary transition-colors">
                                        <Mail className="w-4 h-4" />
                                        Email Address
                                    </label>
                                    <input 
                                        type="email" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={!isEditing}
                                        className="w-full px-5 py-4 rounded-2xl bg-bg-muted border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed font-medium text-text-primary"
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-sm font-bold text-text-secondary mb-2 group-focus-within:text-primary transition-colors">
                                        <Lock className="w-4 h-4" />
                                        Password
                                    </label>
                                    <input 
                                        type="password" 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={!isEditing}
                                        className="w-full px-5 py-4 rounded-2xl bg-bg-muted border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed font-medium text-text-primary"
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <button 
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-2xl font-black text-lg hover:bg-primary-hover transition-all shadow-xl shadow-primary/30 mt-8 animate-in slide-in-from-bottom-4 duration-300"
                                >
                                    <Save className="w-6 h-6" />
                                    Save Changes
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
