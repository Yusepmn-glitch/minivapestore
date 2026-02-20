import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

export default function Home({ products }) {
  return (
    <>
      <Head>
        <title>MINI VAPE STORE | Home - Static Site Generation</title>
        <meta name="description" content="Upgrade Vape Knowledge & Style Bersama MINI VAPE STORE" />
      </Head>

      <div className="space-y-20">
        {/* Hero Section */}
        <section className="text-center py-20 bg-card-bg/50 rounded-3xl border border-secondary/10 px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-headline mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Upgrade Your Essentials <br />
            <span className>& Style</span> Bersama <br />
            <span className="text-highlight">MINI VAPE STORE</span>
          </h1>
          <p className="text-sub-headline text-lg max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Temukan koleksi vape terbaru dan premium hanya di toko kami. Kualitas terjamin, harga bersaing, dan style yang modern untuk para vapers sejati.
          </p>
          <Link href="/belanja" className="btn-primary text-lg px-10 py-4 inline-block animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
            Lihat Semua Produk
          </Link>

          <div className="mt-8 text-xs text-secondary italic">
            * Halaman ini menggunakan teknik <strong>Static Site Generation (SSG)</strong> dengan <strong>Incremental Static Regeneration (ISR)</strong> setiap 60 detik.
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-headline">Launching Terbaru</h2>
              <p className="text-sub-headline">Pilihan terbaik untuk vaping harianmu.</p>
            </div>
            <Link href="/belanja" className="text-highlight font-semibold hover:underline">
              Lihat Semua &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10">
          <div className="card p-8 border border-secondary/10">
            <div className="text-highlight mb-4">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Produk Original</h3>
            <p className="text-sub-headline text-sm">Semua liquid dan device kami 100% original dan bercukai resmi.</p>
          </div>
          <div className="card p-8 border border-secondary/10">
            <div className="text-highlight mb-4">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Fast Response</h3>
            <p className="text-sub-headline text-sm">Tim kami standby untuk memberikan edukasi dan konsultasi vape terbaik.</p>
          </div>
          <div className="card p-8 border border-secondary/10">
            <div className="text-highlight mb-4">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Lokasi Strategis</h3>
            <p className="text-sub-headline text-sm">Kunjungi toko fisik kami untuk mencoba liquid di vape store kami.</p>
          </div>
        </section>
      </div>
    </>
  );
}

// IMPORT DATA LANGSUNG UNTUK SSG
import productsData from '@/data/products.json';

export async function getStaticProps() {
  try {
    // Simulasi fetch dari data lokal yang ada di folder 'src/data'
    // User bisa mengedit file 'src/data/products.json' untuk merubah isi produk
    const products = productsData.products.slice(0, 6);

    return {
      props: {
        products: products,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error('Fetch error:', error);
    return {
      props: {
        products: [],
      },
      revalidate: 60,
    };
  }
}
