import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import SectionTitle from './SectionTitle';

const SLIDE_SECONDS = 4;

const normalizeImage = (image, index) =>
    typeof image === 'string' ? { src: image, caption: `NCSE archive frame ${index + 1}` } : image;

const CarouselSection = ({ title, subtitle, label, images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const normalizedImages = images.map(normalizeImage);
    const total = normalizedImages.length;

    // Moves to the next photo automatically; an arrow click restarts the timer
    useEffect(() => {
        if (total < 2) return;
        const timer = setTimeout(() => setCurrentIndex((i) => (i + 1) % total), SLIDE_SECONDS * 1000);
        return () => clearTimeout(timer);
    }, [currentIndex, total]);

    if (!total) return null;

    const currentImage = normalizedImages[currentIndex];
    const prevImage = normalizedImages[(currentIndex - 1 + total) % total];
    const nextImage = normalizedImages[(currentIndex + 1) % total];
    const next = () => setCurrentIndex((i) => (i + 1) % total);
    const prev = () => setCurrentIndex((i) => (i - 1 + total) % total);

    const arrowBase =
        'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 md:h-[58px] md:w-[58px]';
    const smooth = { duration: 1, ease: [0.65, 0, 0.35, 1] };

    // Faded photos at the sides
    const sidePhoto = (image, side) => (
        <div className={`pointer-events-none absolute ${side} top-10 hidden h-[330px] w-[24%] overflow-hidden rounded-2xl opacity-40 lg:block`}>
            <AnimatePresence initial={false}>
                <motion.img
                    key={image.src}
                    src={image.src}
                    alt=""
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={smooth}
                    className="absolute inset-0 h-full w-full object-cover"
                />
            </AnimatePresence>
        </div>
    );

    return (
        <section className="!py-20 md:!py-32">
            <div className="container">
                <div className="mx-auto mb-12 max-w-[1060px]">
                    <SectionTitle eyebrow={label} title={title} subtitle={subtitle} />
                </div>

                <div className="relative mx-auto max-w-[1060px]">
                    {total > 1 && (
                        <>
                            {sidePhoto(prevImage, 'left-0')}
                            {sidePhoto(nextImage, 'right-0')}
                            <button type="button" aria-label="Previous image" onClick={prev} className={clsx(arrowBase, 'left-0 border border-white bg-white/80 text-accent shadow-lg md:left-4')}>
                                <ChevronLeft size={24} />
                            </button>
                            <button type="button" aria-label="Next image" onClick={next} className={clsx(arrowBase, 'right-0 border-0 text-white shadow-lg md:right-4')} style={{ background: 'var(--grad)' }}>
                                <ChevronRight size={24} />
                            </button>
                        </>
                    )}

                    <div
                        className={clsx(
                            'relative mx-auto h-[260px] overflow-hidden rounded-3xl border-[6px] border-white/85 bg-surface shadow-[0_40px_80px_rgba(8,80,90,0.28)] sm:h-[340px] md:h-[480px]',
                            total > 1 ? 'w-[calc(100%_-_104px)] md:w-[calc(100%_-_200px)]' : 'w-full'
                        )}
                    >
                        {/* parallax glide: the new photo slides over while the old one drifts back */}
                        <AnimatePresence initial={false}>
                            <motion.div
                                key={currentImage.src}
                                initial={{ x: '100%', zIndex: 1 }}
                                animate={{ x: '0%', zIndex: 1 }}
                                exit={{ x: '-25%', opacity: 0.4, zIndex: 0 }}
                                transition={smooth}
                                className="absolute inset-0 overflow-hidden"
                            >
                                <motion.img
                                    src={currentImage.src}
                                    alt={currentImage.caption}
                                    initial={{ x: '-30%', scale: 1.08 }}
                                    animate={{ x: '0%', scale: 1 }}
                                    transition={smooth}
                                    className="h-full w-full object-cover"
                                />
                            </motion.div>
                        </AnimatePresence>
                        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[rgba(4,40,46,0.78)] via-transparent to-transparent" />
                        <p className="absolute bottom-0 left-0 right-0 z-[3] p-4 font-mono text-xs text-[#99F6E4] sm:text-sm md:p-7 md:text-base">
                            {currentImage.caption}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CarouselSection;