import Head from 'next/head';
import { useStore } from '@/context/StoreContext';
import Image from 'next/image';
import Link from 'next/link';

export default function Keranjang() {
    const { cart, removeFromCart, clearCart } = useStore();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <>
            <Head>
                <title>Keranjang | MINI VAPE STORE</title>
            </Head>

            <div>
                <h1 className="text-4xl font-bold text-headline mb-10">Keranjang Belanja</h1>

                {cart.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div key={item.id} className="card p-4 flex items-center gap-6 border border-secondary/10">
                                    <div className="relative w-24 h-24 flex-shrink-0 bg-background/50 rounded-lg overflow-hidden">
                                        <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-headline">{item.title}</h3>
                                        <p className="text-sub-headline text-sm">Rp.{item.price.toLocaleString('id-ID')} x {item.quantity}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-headline mb-2">Rp.{(item.price * item.quantity).toLocaleString('id-ID')}</p>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 hover:text-red-400 text-sm font-medium"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <div className="flex justify-between items-center pt-4">
                                <button
                                    onClick={clearCart}
                                    className="text-secondary hover:text-headline text-sm font-medium transition-colors"
                                >
                                    Bersihkan Keranjang
                                </button>
                                <Link href="/belanja" className="text-highlight hover:underline font-medium">
                                    &larr; Lanjut Belanja
                                </Link>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="card p-8 border border-secondary/10 sticky top-24">
                                <h2 className="text-2xl font-bold mb-6">Ringkasan</h2>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-sub-headline">
                                        <span>Subtotal</span>
                                        <span>Rp.{total.toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between text-sub-headline">
                                        <span>Pengiriman</span>
                                        <span>Gratis</span>
                                    </div>
                                    <div className="border-t border-secondary/10 pt-4 flex justify-between text-xl font-bold text-headline">
                                        <span>Total</span>
                                        <span>Rp.{total.toLocaleString('id-ID')}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => alert('Checkout simulasi berhasil!')}
                                    className="btn-primary w-full py-4 text-center"
                                >
                                    Checkout Sekarang
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-20 bg-card-bg/30 rounded-3xl border border-dashed border-secondary/20">
                        <div className="text-secondary mb-6 flex justify-center">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-headline mb-2">Keranjang Kosong</h2>
                        <p className="text-sub-headline mb-8">Wah, keranjangmu masih sepi nih.</p>
                        <Link href="/belanja" className="btn-primary">
                            Mulai Belanja
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
