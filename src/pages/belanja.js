import Head from 'next/head';
import ProductCard from '@/components/ProductCard';

export default function Belanja({ products }) {
    return (
        <>
            <Head>
                <title>Belanja | MINI VAPE STORE - Server-Side Rendering</title>
                <meta name="description" content="Seluruh koleksi produk vape modern dari MINI VAPE STORE" />
            </Head>

            <div>
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-bold text-headline mb-4">Katalog Produk</h1>
                    <p className="text-sub-headline max-w-2xl">
                        Jelajahi koleksi terlengkap kami. Dari pod system hingga mod high-end, semua ada di sini.
                    </p>
                    <div className="mt-4 inline-block px-4 py-2 bg-tertiary/20 text-tertiary rounded-lg text-xs font-semibold">
                        SERVER-SIDE RENDERING: Data selalu fresh setiap refresh halaman.
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </>
    );
}

// IMPORT DATA LANGSUNG UNTUK SSR
import productsData from '@/data/products.json';

export async function getServerSideProps() {
    try {
        // Mengambil seluruh data dari folder local data
        const products = productsData.products;

        return {
            props: {
                products: products,
            },
        };
    } catch (error) {
        console.error('SSR Fetch error:', error);
        return {
            props: {
                products: [],
            },
        };
    }
}
