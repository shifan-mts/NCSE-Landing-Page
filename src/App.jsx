import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Aurora from './components/Aurora';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Events from './pages/Events';
import Board from './pages/Board';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    return (
        <div className="relative flex flex-col min-h-screen text-foreground">
            <Aurora />
            <ScrollToTop />
            <Navbar />
            <main className="relative z-10 flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/board" element={<Board />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
