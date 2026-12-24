import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X } from 'lucide-react';
import clsx from 'clsx';
import { events } from '../data';
import BatchTabs from '../components/BatchTabs';
import PageHeader from '../components/PageHeader';


const ImageViewer = ({ image, onClose }) => {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKey);
        };
    }, [onClose]);

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label={image.title}
            onClick={onClose}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4"
        >
            <button
                type="button"
                autoFocus
                onClick={onClose}
                className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-lg cursor-pointer"
            >
                <X size={18} />
                Close
            </button>
            <img
                src={image.src}
                alt={image.title}
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[85vh] rounded-xl object-contain"
            />
        </div>,
        document.body
    );
};

const Events = () => {
    const batches = events.map(e => e.batch);
    const currentBatch = events.find(e => e.isCurrent)?.batch || batches[0];
    const [activeBatch, setActiveBatch] = useState(currentBatch);
    const [openImage, setOpenImage] = useState(null);
    const closeImage = useCallback(() => setOpenImage(null), []);

    const activeEvents = events.find(e => e.batch === activeBatch)?.events || [];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.3 } }
    };

    return (
        <div className="min-h-screen pt-28 md:pt-40 pb-20 relative overflow-hidden">
            <div className="container relative z-10">
                <div className="mb-14">
                    <PageHeader
                        path="NCSE://EVENTS"
                        title="Our"
                        accent="Events"
                        subtitle="Explore the hackathons, workshops, summits, and ceremonies that define the NCSE workshop floor."
                        badge="EVENT ARCHIVE"
                    />
                </div>

                <BatchTabs batches={batches} activeBatch={activeBatch} setActiveBatch={setActiveBatch} />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeBatch}
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 auto-rows-fr gap-6 mt-8"
                    >
                        {activeEvents.map((evt, index) => {
                           
                            const total = activeEvents.length;
                            const inPair = total >= 4 && total % 3 === 1 && index >= total - 4;
                            const pairSpot = index - (total - 4); // 0 to 3 inside the two rows of two

                            
                            let lgStart = 'lg:col-start-auto';
                            if (inPair) lgStart = pairSpot % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-4';
                            else if (index === total - 1 && total % 3 === 1) lgStart = 'lg:col-start-3';
                            else if (index === total - 2 && total % 3 === 2) lgStart = 'lg:col-start-2';

                            return (
                            <motion.article
                                key={evt.id}
                                variants={itemVariants}
                                whileHover={{ y: -4 }}
                                className={clsx(
                                    'group gcard overflow-hidden flex flex-col md:col-span-2 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(13,148,136,0.22)]',
                                    index === total - 1 && total % 2 === 1 ? 'md:col-start-2' : 'md:col-start-auto',
                                    lgStart
                                )}
                            >
                               
                                <div className="relative w-full h-72 flex-none bg-surface-2 overflow-hidden">
                                    {evt.images.length > 0 ? (
                                        <>
                                           
                                            <img
                                                src={evt.images[0]}
                                                alt=""
                                                aria-hidden="true"
                                                className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-50"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setOpenImage({ src: evt.images[0], title: evt.title })}
                                                aria-label={`View full image for ${evt.title}`}
                                                className="absolute inset-0 block w-full h-full border-0 bg-transparent p-3 cursor-zoom-in"
                                            >
                                                <img
                                                    src={evt.images[0]}
                                                    alt={evt.title}
                                                    loading="lazy"
                                                    className="w-full h-full object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                                                />
                                                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full bg-black/70 px-4 py-1.5 text-xs font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                    View poster
                                                </span>
                                            </button>
                                        </>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Calendar className="text-accent" size={40} />
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex flex-wrap items-center gap-2 mb-4">
                                        <span className="chip chip-solid">{evt.date}</span>
                                        <span className="chip">{evt.category}</span>
                                        <span className={clsx('chip', evt.status !== 'Upcoming' && 'chip-muted')}>
                                            {evt.status}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-3">
                                        {evt.title}
                                        <span aria-hidden="true" className="mt-2 block h-0.5 w-8 rounded-full bg-accent transition-all duration-500 group-hover:w-24" />
                                    </h3>
                                    <p className="text-sm leading-relaxed">
                                        {evt.description}
                                    </p>
                                </div>
                            </motion.article>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {activeEvents.length === 0 && (
                    <div className="py-20 text-center">
                        <Calendar className="text-accent mx-auto mb-4" size={48} />
                        <p className="mb-6">No events found for this batch yet.</p>
                        <Link to="/contact" className="btn btn-secondary">Suggest an Event</Link>
                    </div>
                )}
            </div>

            {openImage && <ImageViewer image={openImage} onClose={closeImage} />}
        </div>
    );
};

export default Events;