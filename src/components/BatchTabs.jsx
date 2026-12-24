import { motion } from 'framer-motion';
import clsx from 'clsx';

const BatchTabs = ({ batches, activeBatch, setActiveBatch }) => {
    return (
        // mobile: a 3-column grid so every batch is visible; big screens: one row
        <div
            role="tablist"
            aria-label="Select batch"
            className="grid grid-cols-3 gap-2 mb-8 md:flex md:justify-center md:gap-8 md:border-b md:border-accent/20"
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
                            'relative px-1 py-3 text-[13px] md:text-sm font-mono whitespace-nowrap transition-colors cursor-pointer rounded-xl border md:rounded-none md:border-0 md:bg-transparent',
                            isActive
                                ? 'border-transparent bg-[linear-gradient(135deg,#0D9488,#0891B2)] text-white font-semibold md:bg-none md:text-accent'
                                : 'border-accent/30 bg-white text-foreground-muted hover:text-accent'
                        )}
                    >
                        <span className="relative z-10">{batch}</span>
                        {isActive && (
                            <motion.span
                                layoutId="activeTabIndicator"
                                className="absolute left-0 right-0 bottom-0 hidden h-[3px] rounded-full md:block"
                                style={{ background: 'var(--grad)' }}
                                initial={false}
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default BatchTabs;