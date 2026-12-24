import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HudPanel from './HudPanel';
import { associationInfo, events } from '../data';

const tickerItems = ['Hackathons', 'Workshops', 'Mentorship', 'Industry Talks'];

const nameWords = associationInfo.fullName.split(' ');
const lastWord = nameWords.pop();
const nameStart = nameWords.join(' ');

const latestBatch = events.find((batch) => batch.isCurrent) || events[0];
const latestEvent = latestBatch.events[latestBatch.events.length - 1];

const TickerGroup = () => (
    <span className="flex flex-none items-center">
        {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
                <span className="px-3">{item.toUpperCase()}</span>
                <span className="px-1">◆</span>
            </span>
        ))}
    </span>
);

const Sparkline = () => (
    <svg width="190" height="48" viewBox="0 0 190 48" className="mt-1 max-w-full" aria-hidden="true">
        <polyline
            points="0,40 20,34 40,38 62,24 84,28 106,16 128,20 150,8 190,4"
            fill="none"
            stroke="#0D9488"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
    </svg>
);

const sideCard = 'glass absolute z-10 hidden w-[236px] rounded-[18px] p-5 shadow-[0_24px_50px_rgba(13,148,136,0.22)] min-[1400px]:block';

const Hero = () => {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative !pt-[148px] !pb-0 md:!pt-[168px]">
            <div className="relative mx-auto max-w-[1108px] px-4 sm:px-6">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="relative"
                >
                    <HudPanel path="NCSE://HOME">
                        <div className="px-4 pb-16 pt-14 text-center sm:pb-[76px] sm:pt-[68px] md:px-10">
                            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-accent shadow-[0_4px_14px_rgba(13,148,136,0.12)] sm:text-sm sm:tracking-widest">
                                <span aria-hidden="true">●</span>
                                Current Batch · {associationInfo.currentBatch}
                            </span>

                            <span className="accent-line mx-auto my-5" />

                            <h1 className="mb-0">
                                <span className="hero-title">NCSE</span>
                                <span className="mt-3 block text-[clamp(1.15rem,3.2vw,2.1rem)] font-semibold leading-snug tracking-normal text-foreground">
                                    {nameStart} <span className="gt">{lastWord}</span>
                                </span>
                            </h1>

                            <p className="mt-3 text-sm sm:text-base">{associationInfo.department}</p>

                            <p className="mb-7 mt-5 text-base text-foreground sm:text-lg md:text-[1.35rem]">
                                <span className="font-mono text-accent-hover">&gt;</span> {associationInfo.tagline}
                                <span className="cursor-blink ml-1.5 inline-block h-5 w-[10px] translate-y-0.5 bg-accent" aria-hidden="true" />
                            </p>

                            <div className="mx-auto flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
                                <Link to="/events" className="btn btn-primary justify-center">
                                    Explore Events
                                    <ArrowRight size={18} />
                                </Link>
                                <Link to="/board" className="btn btn-secondary justify-center">
                                    Meet the Board
                                </Link>
                            </div>
                        </div>

                        <div className="hud-ticker" aria-hidden="true">
                            <div className="hud-ticker-track">
                                <TickerGroup />
                                <TickerGroup />
                            </div>
                        </div>
                    </HudPanel>

                </motion.div>
            </div>
        </section>
    );
};

export default Hero;