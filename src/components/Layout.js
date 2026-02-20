import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-headline font-sans">
            <Navbar />
            <main className="max-w-6xl mx-auto px-6 py-24">
                {children}
            </main>
            <footer className="border-t border-secondary/20 py-8 text-center text-sub-headline">
                <p>&copy; {new Date().getFullYear()} MINI VAPE STORE. Yusep Muhamad Nurhakim.</p>
            </footer>
        </div>
    );
};

export default Layout;
