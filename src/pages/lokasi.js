import Head from 'next/head';

export default function Lokasi() {
    return (
        <>
            <Head>
                <title>Lokasi Toko | MINI VAPE STORE</title>
            </Head>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-headline mb-10">
                    Lokasi Toko Kami
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* TASIKMALAYA */}
                    <div className="card overflow-hidden border border-secondary/10">
                        <div className="aspect-video">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.722048558063!2d108.19563470000001!3d-7.158099099999988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f4f1afb4f886b%3A0x18f21ae323b5836e!2sMini%20Vape%20store!5e0!3m2!1sid!2sid!4v1771493235150!5m2!1sid!2sid"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">
                                Mini Vape Store
                            </h3>
                            <p className="text-sub-headline text-sm mb-4">
                                Jl. Ciawi - Panumbangan, Sukaresik Ciupih, <br />
                                Kab. Tasikmalaya, 46415
                            </p>
                            <div className="space-y-2 text-xs text-sub-headline">
                                <p>Senin - Jumat: 10:00 - 22:00</p>
                                <p>Sabtu - Minggu: 12:00 - 00:00</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* CONTACT SECTION */}
                <div className="mt-20 card p-10 text-center bg-highlight border-none text-white rounded-xl">
                    <h2 className="text-3xl font-bold mb-4">
                        Punya Pertanyaan?
                    </h2>
                    <p className="mb-6 opacity-90">
                        Hubungi kami untuk konsultasi liquid atau device.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">

                        {/* WHATSAPP */}
                        <a
                            href="https://wa.me/6281322100741?text=Halo%20saya%20ingin%20konsultasi%20liquid"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white hover:text-highlight transition-all"
                        >
                            Hubungi WhatsApp
                        </a>

                        {/* INSTAGRAM */}
                        <a
                            href="https://instagram.com/mvs_minivapestore"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white hover:text-highlight transition-all"
                        >
                            Instagram
                        </a>

                        {/* EMAIL */}
                        <a
                            href="mailto:minivapestore@gmail.com"
                            className="border border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white hover:text-highlight transition-all"
                        >
                            Kirim Email
                        </a>

                    </div>
                </div>
            </div>
        </>
    );
}
