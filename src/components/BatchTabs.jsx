import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Check, ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const BatchTabs = ({ batches, activeBatch, setActiveBatch }) => {
    const [open, setOpen] = useState(false);
    const boxRef = useRef(null);

    // close the mobile list on an outside tap or the Escape key
    useEffect(() => {
        if (!open) return;
        const onPointer = (e) => !boxRef.current?.contains(e.target) && setOpen(false);
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <>
            {/* ---------- mobile: one selector with a drop-down list ---------- */}
            <div ref={boxRef} className="relative mx-auto mb-8 max-w-sm md:hidden">
                <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                    className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-accent/30 bg-white p-3 text-left shadow-[0_10px_26px_rgba(13,148,136,0.14)]"
                >
                    <span className="icon-chip h-11 w-11">
                        <CalendarDays size={20} />
                    </span>
                    <span className="flex-1">
                        <span className="block text-xs uppercase text-foreground-muted">Batch</span>
                        <span className="block text-lg font-semibold text-foreground">{activeBatch}</span>
                    </span>
                    <ChevronDown size={20} className={clsx('text-accent transition-transform', open && 'rotate-180')} />
                </button>

                <AnimatePresence>
                    {open && (
                        <motion.ul
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 right-0 top-full z-30 m-0 mt-2 list-none rounded-2xl border border-accent/20 bg-white p-2 shadow-[0_24px_50px_rgba(6,53,58,0.22)]"
                        >
                            {batches.map((batch) => {
                                const isActive = activeBatch === batch;
                                return (
                                    <li key={batch}>
                                        <button
                                            type="button"
                                            aria-current={isActive}
                                            onClick={() => {
                                                setActiveBatch(batch);
                                                setOpen(false);
                                            }}
                                            className={clsx(
                                                'flex w-full cursor-pointer items-center justify-between rounded-xl border-0 px-4 py-3 text-base',
                                                isActive ? 'bg-accent/10 font-semibold text-accent' : 'bg-transparent text-foreground'
                                            )}
                                        >
                                            {batch}
                                            {isActive && <Check size={18} />}
                                        </button>
                                    </li>
                                );
                            })}
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>

            {/* ---------- big screens: underline tabs ---------- */}
            <div
                role="tablist"
                aria-label="Select batch"
                className="hidden md:flex justify-center gap-8 mb-8 border-b border-accent/20"
            >
                {batches.map((batch) => {
                    const isActive = activeBatch === batch;
                    return (
                        <button
                            key={batch}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveBatch(batch)}
                            className={clsx(
                                'relative px-1 py-3 text-sm font-mono whitespace-nowrap transition-colors border-0 bg-transparent cursor-pointer',
                                isActive ? 'text-accent font-semibold' : 'text-foreground-muted hover:text-accent'
                            )}
                        >
                            <span className="relative z-10">{batch}</span>
                            {isActive && (
                                <motion.span
                                    layoutId="activeTabIndicator"
                                    className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full"
                                    style={{ background: 'var(--grad)' }}
                                    initial={false}
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </>
    );
};

export default BatchTabs;