import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, Search, Loader2 } from 'lucide-react';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    
    return (
        <div className="bg-bg-card rounded-2xl border border-border-custom overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="h-64 overflow-hidden bg-white p-6 relative">
                <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    ${product.price}
                </div>
            </div>
            <div className="p-6">
                <p className="text-xs text-primary font-bold uppercase tracking-wider mb-2">{product.category}</p>
                <h3 className="text-lg font-bold text-text-primary line-clamp-1 mb-2 group-hover:text-primary transition-colors">
                    {product.title}
                </h3>
                <p className="text-text-secondary text-sm line-clamp-2 mb-6 h-10">
                    {product.description}
                </p>
                <button 
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-center gap-2 bg-bg-muted hover:bg-primary hover:text-white border border-border-custom py-3 rounded-xl transition-all font-semibold group/btn"
                >
                    <ShoppingCart className="w-5 h-5 group-hover/btn:animate-bounce" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
                setFilteredProducts(response.data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        const filtered = products.filter(product => 
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(filtered);
    }, [searchTerm, products]);

    if (loading) {
        return (
            <div className="h-full flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-text-secondary font-medium animate-pulse">Loading products...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-text-primary">Our Products</h1>
                    <p className="text-text-secondary mt-1">Discover our collection of quality goods.</p>
                </div>
                <div className="relative max-w-md w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Search products or categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl bg-bg-card border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                    />
                </div>
            </header>

            {filteredProducts.length === 0 ? (
                <div className="bg-bg-card rounded-2xl border border-border-custom p-12 text-center">
                    <p className="text-text-secondary text-lg">No products found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;
