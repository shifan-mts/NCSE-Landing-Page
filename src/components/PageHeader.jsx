import { motion } from 'framer-motion';
import HudPanel from './HudPanel';

const PageHeader = ({ path, title, accent, subtitle, badge, eyebrow }) => (
    <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
    >
        <HudPanel path={path}>
            <div className="relative px-6 pb-10 pt-20 md:px-14 md:pb-12 md:pt-[84px]">
                {badge && (
                    <span className="chip mb-5 inline-block md:absolute md:right-12 md:top-[88px] md:mb-0">
                        {badge}
                    </span>
                )}
                {eyebrow && (
                    <p className="mb-4 font-mono text-sm tracking-widest text-accent">{eyebrow}</p>
                )}
                <span className="accent-line mb-5" />
                <h1 className="mb-4">
                    {title}
                    {accent && (
                        <>
                            {' '}
                            <span className="gt">{accent}</span>
                        </>
                    )}
                </h1>
                <p className="max-w-2xl text-lg md:text-xl">{subtitle}</p>
            </div>
        </HudPanel>
    </motion.div>
);

export default PageHeader;
