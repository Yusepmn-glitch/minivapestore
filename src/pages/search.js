import Head from 'next/head';
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';

export default function Search() {
    const [products, setProducts] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * IMPLEMENTASI CSR (Client-Side Rendering)
     * Data di-fetch di sisi client menggunakan useEffect.
     * Cocok untuk fitur interaktif seperti pencarian realtime.
     */
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                // Menggunakan Local API Route /api/products
                const url = keyword
                    ? `/api/products?q=${keyword}`
                    : '/api/products';

                const res = await fetch(url);
                if (!res.ok) throw new Error('Gagal mengambil data produk');
                const data = await res.json();
                setProducts(data.products);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        // Debounce search
        const timeoutId = setTimeout(() => {
            fetchProducts();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [keyword]);

    return (
        <>
            <Head>
                <title>Search | MINI VAPE STORE - Client-Side Rendering</title>
            </Head>

            <div>
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-headline mb-4 text-center md:text-left">Cari Produk</h1>
                    <div className="relative max-w-xl mx-auto md:mx-0">
                        <input
                            type="text"
                            placeholder="Ketik nama vape atau liquid..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="w-full bg-card-bg border border-secondary/20 rounded-xl px-6 py-4 text-headline focus:outline-none focus:border-highlight transition-colors"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                    <div className="mt-4 text-center md:text-left inline-block px-4 py-2 bg-highlight/20 text-highlight rounded-lg text-xs font-semibold">
                        CLIENT-SIDE RENDERING: Fetch data via useEffect & useState.
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-12 h-12 border-4 border-highlight border-t-transparent rounded-full animate-spin"></div>
                        <p className="mt-4 text-sub-headline">Mencari produk terbaik untukmu...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-6 rounded-xl text-center">
                        {error}
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-card-bg/30 rounded-3xl border border-dashed border-secondary/20">
                        <p className="text-sub-headline text-lg">Produk "{keyword}" tidak ditemukan.</p>
                    </div>
                )}
            </div>
        </>
    );
}
