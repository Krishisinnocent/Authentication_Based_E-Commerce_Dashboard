import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, User, LogOut, Sun, Moon, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <nav className="bg-bg-card border-b border-border-custom px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-80">
            <div className="flex items-center gap-4">
                <Link to="/dashboard" className="flex items-center gap-2">
                    <div className="bg-primary p-2 rounded-xl rotate-12">
                        <ShoppingCart className="text-white w-6 h-6 -rotate-12" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-text-primary hidden sm:block">
                        LUXE<span className="text-primary">DASH</span>
                    </span>
                </Link>
            </div>

            <div className="flex items-center gap-2 md:gap-6">
                <button 
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-3 hover:bg-bg-muted rounded-2xl transition-all text-text-secondary hover:text-primary active:scale-90"
                    title="Toggle Theme"
                >
                    {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                </button>

                <Link to="/cart" className="relative p-3 hover:bg-bg-muted rounded-2xl transition-all group active:scale-90" title="View Cart">
                    <ShoppingCart className="w-6 h-6 text-text-secondary group-hover:text-primary" />
                    {cartCount > 0 && (
                        <span className="absolute top-1 right-1 bg-danger text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full animate-bounce shadow-lg border-2 border-bg-card">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <div className="h-8 w-[1px] bg-border-custom hidden sm:block"></div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-black text-text-primary leading-none">{user?.name}</p>
                        <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Premium Member</p>
                    </div>
                    <Link to="/profile" className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border-2 border-transparent hover:border-primary transition-all overflow-hidden group">
                        <User className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                    </Link>
                </div>
                
                <button 
                    onClick={logout}
                    className="p-3 hover:bg-danger/10 rounded-2xl transition-all text-text-secondary hover:text-danger active:scale-90 md:ml-2"
                    title="Logout"
                >
                    <LogOut className="w-6 h-6" />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
