import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
    const router = useRouter();
    const { wishlist, cart } = useStore();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Belanja', href: '/belanja' },
        { name: 'Lokasi Toko', href: '/lokasi' },
        { name: 'Wishlist', href: '/wishlist' },
        { name: 'Keranjang', href: '/keranjang' },
        { name: 'Search', href: '/search' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-secondary/20 h-16">
            <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-highlight">
                    MVS
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium transition-colors hover:text-highlight flex items-center ${router.pathname === link.href ? 'text-highlight' : 'text-sub-headline'
                                }`}
                        >
                            {link.name}
                            {link.name === 'Wishlist' && wishlist.length > 0 && (
                                <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-highlight text-white rounded-full">
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>
                    ))}
                </div>

                {/* Menu (Mobile) */}
                <button
                    className="md:hidden text-headline focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Sidebar */}
            {isOpen && (
                <div className="md:hidden bg-card-bg border-b border-secondary/20 animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col p-6 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-lg font-medium ${router.pathname === link.href ? 'text-highlight' : 'text-headline'
                                    }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                                {link.name === 'Wishlist' && wishlist.length > 0 && (
                                    <span className="ml-2 px-2 py-0.5 text-xs bg-highlight text-white rounded-full">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
