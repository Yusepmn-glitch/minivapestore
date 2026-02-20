import Head from 'next/head';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function Wishlist() {
    const { wishlist } = useStore();

    return (
        <>
            <Head>
                <title>Wishlist | MINI VAPE STORE</title>
            </Head>

            <div>
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-bold text-headline mb-4">Wishlist Saya</h1>
                    <p className="text-sub-headline">Produk-produk yang kamu incar ada di sini.</p>
                </div>

                {wishlist.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {wishlist.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-card-bg/30 rounded-3xl border border-dashed border-secondary/20">
                        <div className="text-secondary mb-6 flex justify-center">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-headline mb-2">Wishlist Kosong</h2>
                        <p className="text-sub-headline mb-8">Belum ada produk yang kamu tambahkan ke wishlist.</p>
                        <Link href="/belanja" className="btn-primary">
                            Cari Produk Sekarang
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
