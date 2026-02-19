import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { ShoppingBag, ShoppingCart, User, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';

const Dashboard = () => {
    const { user } = useAuth();
    const [timeLeft, setTimeLeft] = useState('');

    const dashboardSlides = [
        {
          title: "New Summer Collection",
          description: "Explore the latest trends in fashion and accessories for this summer season.",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600",
          buttonText: "Shop Now"
        },
        {
          title: "Tech Innovation Week",
          description: "Get up to 40% off on premium laptops, gadgets, and smart home devices.",
          image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1600",
          buttonText: "Learn More"
        },
        {
          title: "Premium Lifestyle",
          description: "Discover curated products designed to elevate your daily lifestyle experience.",
          image: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=1600",
          buttonText: "View Deals"
        }
    ];

    useEffect(() => {
        const calculateTimeLeft = () => {
            const expiry = localStorage.getItem('sessionExpiry');
            if (!expiry) return;

            const now = new Date().getTime();
            const diff = parseInt(expiry) - now;

            if (diff <= 0) {
                setTimeLeft('Expired');
                return;
            }

            const minutes = Math.floor(diff / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);
            setTimeLeft(`${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft();

        return () => clearInterval(timer);
    }, []);

    const stats = [
        { label: 'Products', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10', link: '/products' },
        { label: 'My Cart', icon: ShoppingCart, color: 'text-success', bg: 'bg-success/10', link: '/cart' },
        { label: 'Profile', icon: User, color: 'text-danger', bg: 'bg-danger/10', link: '/profile' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-text-primary">
                        Welcome back, <span className="text-primary">{user?.name}</span>!
                    </h1>
                    <p className="text-text-secondary mt-1">Here's what's happening with your account today.</p>
                </div>
                <div className="flex items-center gap-2 bg-bg-card px-4 py-2 rounded-xl border border-border-custom shadow-sm">
                    <Clock className="w-5 h-5 text-primary" />
                    <div className="text-sm font-medium">
                        Session expires in: <span className="text-primary font-bold">{timeLeft}</span>
                    </div>
                </div>
            </header>

            <Carousel slides={dashboardSlides} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Link 
                        key={stat.label} 
                        to={stat.link}
                        className="group bg-bg-card p-6 rounded-2xl border border-border-custom hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1"
                    >
                        <div className="flex items-center justify-between">
                            <div className={`${stat.bg} p-4 rounded-xl`}>
                                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                            </div>
                            <ChevronRight className="w-6 h-6 text-text-muted group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-text-primary">{stat.label}</h3>
                        <p className="text-text-secondary text-sm">Explore and manage your {stat.label.toLowerCase()}.</p>
                    </Link>
                ))}
            </div>

            <div className="bg-bg-card rounded-2xl border border-border-custom p-8 overflow-hidden relative">
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold text-text-primary">Quick Actions</h2>
                    <p className="text-text-secondary mt-1 mb-6">Common tasks you might want to perform.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/products" className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium">
                            Browse Products
                        </Link>
                        <Link to="/profile" className="px-6 py-2 bg-bg-muted border border-border-custom rounded-lg hover:bg-border-custom transition-colors font-medium">
                            Update Profile
                        </Link>
                    </div>
                </div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            </div>
        </div>
    );
};

export default Dashboard;
