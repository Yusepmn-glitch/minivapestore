import Image from 'next/image';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }) => {
    const { addToWishlist, removeFromWishlist, isInWishlist, addToCart } = useStore();
    const wishlisted = isInWishlist(product.id);

    return (
        <div className="card group p-4 border border-secondary/10 flex flex-col h-full bg-card-bg rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-highlight/20">
            <div className="relative aspect-square mb-4 overflow-hidden rounded-lg bg-background/50">
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button
                    onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                    className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all ${wishlisted ? 'bg-highlight text-white' : 'bg-background/50 text-headline hover:bg-highlight hover:text-white'
                        }`}
                >
                    <svg className="w-5 h-5" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>
            </div>

            <div className="flex-grow">
                <h3 className="text-card-heading font-bold text-lg mb-1 group-hover:text-highlight transition-colors">
                    {product.title}
                </h3>
                <p className="text-card-paragraph text-xs line-clamp-2 mb-3">
                    {product.description}
                </p>
            </div>

            <div className="mt-auto flex items-center justify-between">
                <span className="text-headline font-bold text-xl">
                    Rp.{product.price.toLocaleString('id-ID')}
                </span>
                <button
                    onClick={() => addToCart(product)}
                    className="btn-primary text-sm flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
