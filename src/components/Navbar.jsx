import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Home, CalendarDays, Users, Info, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const navLinks = [
    { name: 'Home', path: '/', Icon: Home },
    { name: 'Events', path: '/events', Icon: CalendarDays },
    { name: 'Board', path: '/board', Icon: Users },
    { name: 'About', path: '/about', Icon: Info },
    { name: 'Contact', path: '/contact', Icon: Mail },
];

const activePill = 'bg-[linear-gradient(135deg,#0D9488,#0891B2)] shadow-[0_8px_18px_rgba(13,148,136,0.35)]';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // close the mobile menu with the Escape key
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen]);

    return (
        <nav className="absolute left-0 right-0 top-0 z-50 px-4 py-3 sm:px-6 md:py-5">
            {/* ---------- mobile ---------- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-[#06353A]/50 md:hidden"
                    />
                )}
            </AnimatePresence>

            <div className="relative md:hidden">
                <div className="flex h-16 items-center justify-between rounded-full border border-accent/20 bg-white/95 pl-2 pr-2 shadow-[0_10px_26px_rgba(8,80,90,0.16)]">
                    <NavLink to="/" aria-label="NCSE home" onClick={() => setIsOpen(false)} className="flex items-center gap-3 no-underline">
                        <img src="/images/ncse-logo.png" alt="" className="h-12 w-12 rounded-full bg-white object-contain ring-2 ring-accent/40" />
                        <span className="text-lg font-extrabold tracking-wider text-[#082F33]">NCSE</span>
                    </NavLink>

                    <button
                        type="button"
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen((open) => !open)}
                        className={clsx('flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 text-white', activePill)}
                    >
                        <motion.span key={isOpen ? 'close' : 'open'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="flex">
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </motion.span>
                    </button>
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -12, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 top-full mt-3 flex max-h-[calc(100dvh-112px)] origin-top flex-col gap-2 overflow-y-auto rounded-[28px] bg-white p-3 shadow-[0_24px_50px_rgba(6,53,58,0.35)]"
                        >
                            {navLinks.map(({ name, path, Icon }, index) => (
                                <motion.div
                                    key={name}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * index }}
                                >
                                    <NavLink
                                        to={path}
                                        end={path === '/'}
                                        onClick={() => setIsOpen(false)}
                                        className="block no-underline"
                                    >
                                        {({ isActive }) => (
                                            <span className={clsx('flex items-center gap-4 rounded-2xl p-2 pr-4 font-semibold', isActive ? clsx(activePill, 'text-white') : 'bg-accent/[0.06] text-[#082F33] active:bg-accent/15')}>
                                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-accent shadow-sm">
                                                    <Icon size={19} />
                                                </span>
                                                <span className="flex-1">{name}</span>
                                                <ChevronRight size={18} className={isActive ? 'text-white' : 'text-accent'} />
                                            </span>
                                        )}
                                    </NavLink>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* ---------- big screens ---------- */}
            <div className="relative mx-auto hidden md:block md:w-fit">
                {/* white pill bar */}
                <div className="flex h-[76px] items-center justify-end rounded-full bg-white/95 pr-3 pl-32 shadow-[0_12px_30px_rgba(8,80,90,0.14)] backdrop-blur-xl">
                    <div className="flex items-center gap-2 rounded-full bg-accent/[0.08] p-2">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === '/'}
                                className="group relative rounded-full px-4 py-2.5 text-[0.95rem] font-semibold no-underline lg:px-5"
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-pill"
                                                className={clsx('absolute inset-0 rounded-full', activePill)}
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        {!isActive && (
                                            // soft pill that grows in, with a short line under the word
                                            <>
                                                <span className="absolute inset-0 scale-75 rounded-full bg-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                                                <span className="absolute bottom-1.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 group-hover:w-5" />
                                            </>
                                        )}
                                        <span className={clsx('relative transition-colors', isActive ? 'text-white' : 'text-foreground-muted group-hover:text-accent')}>
                                            {link.name}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* round logo that sticks out of the bar */}
                <NavLink
                    to="/"
                    aria-label="NCSE home"
                    className="absolute left-0 top-[38px] flex h-[96px] w-[96px] -translate-y-1/2 items-center justify-center rounded-full bg-white p-1 shadow-[0_10px_28px_rgba(8,80,90,0.28)] ring-2 ring-accent/40"
                >
                    <img src="/images/ncse-logo.png" alt="NCSE logo" className="h-full w-full rounded-full object-contain" />
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;