import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ShoppingCart, User, HelpCircle } from 'lucide-react';

const SidebarItem = (props) => {
    const { to, Icon, label } = props;
    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => `
                flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group relative
                ${isActive 
                    ? 'bg-primary text-white shadow-xl shadow-primary/30' 
                    : 'text-text-secondary hover:bg-primary/10 hover:text-primary'}
            `}
        >
            <Icon className="w-6 h-6 shrink-0" />
            <span className="font-bold tracking-tight hidden lg:block">{label}</span>
            {/* Tooltip for mobile/collapsed state */}
            <span className="absolute left-full ml-4 px-2 py-1 bg-text-primary text-bg-main text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none lg:hidden z-50 whitespace-nowrap">
                {label}
            </span>
        </NavLink>
    );
};

const Sidebar = () => {
    return (
        <aside className="bg-bg-card border-r border-border-custom w-20 lg:w-64 flex flex-col transition-all duration-300 z-40">
            <div className="flex-1 py-8 px-3 space-y-2">
                <SidebarItem to="/dashboard" Icon={LayoutDashboard} label="Dashboard" />
                <SidebarItem to="/products" Icon={ShoppingBag} label="Products" />
                <SidebarItem to="/cart" Icon={ShoppingCart} label="My Cart" />
                <SidebarItem to="/profile" Icon={User} label="Profile" />
            </div>
            
            <div className="p-4 mt-auto">
                <div className="bg-bg-muted rounded-3xl p-6 hidden lg:block border border-border-custom relative overflow-hidden group">
                    <div className="relative z-10">
                        <HelpCircle className="w-8 h-8 text-primary mb-3" />
                        <p className="text-sm font-black text-text-primary">Need Help?</p>
                        <p className="text-[10px] text-text-secondary mt-1 mb-4 font-bold">Check our documentation or contact support.</p>
                        <button className="w-full py-2 bg-bg-card border border-border-custom text-text-primary rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all">
                            Contact Us
                        </button>
                    </div>
                    <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/5 rounded-full group-hover:scale-150 transition-transform"></div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
