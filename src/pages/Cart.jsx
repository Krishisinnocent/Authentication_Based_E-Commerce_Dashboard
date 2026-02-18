import React from 'react';
import { useCart } from '../hooks/useCart';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center space-y-6">
                <div className="bg-bg-card p-12 rounded-full border border-border-custom shadow-xl">
                    <ShoppingBag className="w-24 h-24 text-text-muted" />
                </div>
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-text-primary">Your cart is empty</h2>
                    <p className="text-text-secondary mt-2 mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/products" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/30">
                        <ArrowLeft className="w-5 h-5" />
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tight text-text-primary">Your Cart</h1>
                <p className="text-text-secondary mt-1">Review and manage your selected items.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    {cart.map((item) => (
                        <div key={item.id} className="bg-bg-card rounded-2xl border border-border-custom p-6 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-lg transition-all">
                            <div className="w-32 h-32 bg-white rounded-xl p-4 border border-border-custom flex-shrink-0">
                                <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1 space-y-1 text-center sm:text-left">
                                <h3 className="text-xl font-bold text-text-primary line-clamp-1">{item.title}</h3>
                                <p className="text-primary font-bold text-lg">${item.price}</p>
                                <p className="text-text-secondary text-sm capitalize">{item.category}</p>
                            </div>
                            <div className="flex items-center gap-4 bg-bg-muted rounded-xl p-1 border border-border-custom">
                                <button 
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="p-2 hover:bg-bg-card rounded-lg transition-colors text-text-secondary hover:text-primary"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-bold text-text-primary">{item.quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="p-2 hover:bg-bg-card rounded-lg transition-colors text-text-secondary hover:text-primary"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="text-right min-w-[100px]">
                                <p className="text-xl font-black text-text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    className="mt-2 text-danger flex items-center gap-1 hover:underline text-sm font-semibold ml-auto"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-6">
                    <div className="bg-bg-card rounded-3xl border border-border-custom p-8 shadow-xl sticky top-8">
                        <h3 className="text-2xl font-bold text-text-primary mb-6">Order Summary</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between text-text-secondary">
                                <span>Subtotal</span>
                                <span className="font-bold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-text-secondary">
                                <span>Shipping</span>
                                <span className="text-success font-bold">Free</span>
                            </div>
                            <div className="flex justify-between text-text-secondary">
                                <span>Tax</span>
                                <span className="font-bold">$0.00</span>
                            </div>
                            <div className="pt-4 border-t border-border-custom flex justify-between items-center">
                                <span className="text-xl font-bold text-text-primary">Total</span>
                                <span className="text-3xl font-black text-primary">${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="w-full mt-8 py-4 bg-primary text-white rounded-2xl font-black text-lg hover:bg-primary-hover transition-all shadow-xl shadow-primary/30">
                            Checkout Now
                        </button>
                        <p className="text-center text-text-muted text-xs mt-6">
                            Secure checkout powered by Stripe.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
