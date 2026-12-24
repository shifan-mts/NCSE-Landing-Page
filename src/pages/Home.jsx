import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, BookOpen, CalendarDays, Mic2, Users, Zap } from 'lucide-react';
import clsx from 'clsx';
import Hero from '../components/Hero';
import CarouselSection from '../components/CarouselSection';
import SectionTitle from '../components/SectionTitle';
import { associationInfo, events, inauguralImages } from '../data';

const statItems = [
    { label: 'Members', value: 200, suffix: '+' },
    { label: 'Events conducted', value: 20, suffix: '+' },
    { label: 'Batches active', value: 4, suffix: '+' },
    { label: 'Current batch', value: 2026, suffix: '' },
];

const features = [
    { title: 'Hackathons & Competitions', description: 'Timed build challenges that turn classroom theory into working prototypes.', icon: Zap },
    { title: 'Technical Workshops', description: 'Focused sessions on systems, software, tools, and practical engineering habits.', icon: BookOpen },
    { title: 'Peer Mentorship', description: 'Students helping students through project reviews, guidance, and shared practice.', icon: Users },
    { title: 'Industry Talks & Summits', description: 'Conversations with builders, faculty, alumni, and practitioners from the field.', icon: Mic2 },
];

const focusAreas = ['Hackathons', 'Workshops', 'Mentorship', 'Talks'];


const PINNED_EVENT = /ideathon/i;

const CountUpNumber = ({ value, suffix, active }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) return;
        const totalFrames = 78;
        let frame = 0;
        const counter = setInterval(() => {
            frame += 1;
            setCount(Math.round(value * (1 - Math.pow(1 - frame / totalFrames, 3))));
            if (frame >= totalFrames) clearInterval(counter);
        }, 1000 / 60);
        return () => clearInterval(counter);
    }, [active, value]);

    return (
        <>
            {count}
            {suffix && (
                <span className="ml-0.5 align-top text-[0.62em] font-medium text-[#5EEAD4]">{suffix}</span>
            )}
        </>
    );
};

const StatsPanel = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

    return (
        <section ref={ref} className="!py-20 md:!py-32">
            <div className="mx-auto max-w-[1108px] px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="relative overflow-hidden rounded-[28px] px-5 py-7 md:rounded-[34px] md:py-10 shadow-[0_40px_80px_rgba(6,53,58,0.35)] md:px-12"
                    style={{ background: 'linear-gradient(135deg, #06353A, #0A4C55 55%, #0B5A64)' }}
                >
                    <div className="pointer-events-none absolute -right-28 -top-44 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.35),transparent)]" />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,#5EEAD4,transparent)]" />

                    <div className="relative mb-7 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em]">
                        <span className="text-[#5EEAD4]">{associationInfo.name} · In numbers</span>
                        <span className="flex items-center gap-2 text-[#99F6E4]">
                            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#34D399]" aria-hidden="true" />
                            Batch {associationInfo.currentBatch}
                        </span>
                    </div>

                    <div className="relative grid grid-cols-2 gap-y-7 md:grid-cols-4">
                        {statItems.map(({ label, value, suffix }, index) => (
                            <div
                                key={label}
                                className={clsx(
                                    'min-w-0',
                                    index !== 0 && 'md:border-l md:border-white/20 md:pl-7 lg:pl-9',
                                    index % 2 === 1 && 'border-l border-white/20 pl-6 md:pl-7 lg:pl-9'
                                )}
                            >
                                <p className="font-numeral text-[40px] font-light leading-none text-white sm:text-5xl lg:text-[64px]">
                                    <CountUpNumber value={value} suffix={suffix} active={inView} />
                                </p>
                                <p className="mt-2.5 text-sm font-medium md:text-base text-[#B8F0EA]">{label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const WhatWeDo = () => (
    <section className="!py-0">
        <div className="container">
            <div className="mx-auto grid max-w-[1060px] items-start gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
                <div>
                    <SectionTitle
                        title="What NCSE does"
                        subtitle="A working chapter for students who want to build discipline, confidence, and useful technical work."
                    />
                    <div className="mt-5 flex flex-wrap gap-2">
                        {focusAreas.map((area) => (
                            <span key={area} className="chip uppercase">{area}</span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    {features.map(({ title, description, icon: Icon }) => (
                        <article
                            key={title}
                            className="group glass flex items-center gap-4 rounded-3xl bg-white/80 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5 shadow-[0_10px_26px_rgba(13,148,136,0.12)] transition-all duration-300 hover:translate-x-2 hover:bg-white hover:shadow-[0_18px_40px_rgba(13,148,136,0.22)]"
                        >
                            <span className="icon-chip h-12 w-12 flex-none rounded-2xl sm:h-14 sm:w-14">
                                <Icon size={24} />
                            </span>
                            <div className="min-w-0 flex-1">
                                <h3 className="text-lg font-bold text-foreground sm:text-xl">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed">{description}</p>
                            </div>
                            <ArrowRight size={18} aria-hidden="true" className="hidden flex-none text-accent transition-transform group-hover:translate-x-1 sm:block" />
                        </article>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const RecentEvents = () => {
    const latestBatch = events.find((batch) => batch.isCurrent) || events[0];
    
    const recentEvents = [...latestBatch.events]
        .reverse()
        .sort((a, b) => Number(PINNED_EVENT.test(b.title)) - Number(PINNED_EVENT.test(a.title)))
        .slice(0, 3);
    const [selected, setSelected] = useState(0);
    const active = recentEvents[selected];

    if (!active) return null;

    return (
        <section className="!pt-8 !pb-20 md:!pt-12 md:!pb-28">
            <div className="container">
                <div className="mx-auto mb-12 max-w-[1060px]">
                    <SectionTitle
                        title="Recent Events"
                        subtitle="A quick look at the latest working sessions, ceremonies, and build-focused gatherings."
                    />
                </div>

                <div className="mx-auto max-w-[1060px]">
                    <div className="flex flex-col gap-12 pt-4 md:grid md:grid-cols-3 md:gap-9 md:pb-4">
                        {recentEvents.map((event, index) => (
                            <div key={event.id}>
                            <button
                                type="button"
                                aria-pressed={index === selected}
                                aria-label={`Show details for ${event.title}`}
                                onMouseEnter={() => setSelected(index)}
                                onFocus={() => setSelected(index)}
                                onClick={() => setSelected(index)}
                                className="block w-full cursor-pointer border-0 bg-transparent p-0"
                            >
                                <div
                                    className={clsx(
                                        'relative mx-auto w-full max-w-[310px] overflow-hidden rounded-[20px] border-4 border-white bg-white transition-all duration-300',
                                        index === selected
                                            ? 'shadow-[0_0_40px_rgba(34,211,238,0.45)] ring-4 ring-accent/55 md:-translate-y-2'
                                            : 'shadow-[0_20px_40px_rgba(8,80,90,0.22)]'
                                    )}
                                    style={{ aspectRatio: '1587 / 2245' }}
                                >
                                    {event.images[0] ? (
                                        <>
                                            <img src={event.images[0]} alt={`${event.title} poster`} loading="lazy" className="block h-full w-full object-fill" />
                                        </>
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-surface-2">
                                            <CalendarDays className="text-accent" size={42} />
                                        </div>
                                    )}
                                </div>
                            </button>

                           
                            <div className="mt-5 text-center md:hidden">
                                <h3 className="text-xl font-bold text-foreground">{event.title}</h3>
                                <p className="mt-1 text-sm font-semibold text-accent">{event.date} · {event.category}</p>
                                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed">{event.description}</p>
                            </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 text-center md:hidden">
                        <Link to="/events" className="btn btn-primary inline-flex">
                            View all events <ArrowRight size={16} />
                        </Link>
                    </div>

                    
                    <div className="mt-6 hidden h-0.5 rounded-full md:block bg-[linear-gradient(90deg,#0D9488,#22D3EE,#34D399)]" />
                    <div className="hidden min-h-[210px] pt-10 md:block">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="grid gap-8 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,340px)] md:gap-12"
                            >
                                <div>
                                    <div className="mb-4 flex flex-wrap items-center gap-2.5">
                                        {selected === 0 && !PINNED_EVENT.test(active.title) && (
                                            <span className="chip chip-solid">LATEST</span>
                                        )}
                                        <span className="chip">{active.category}</span>
                                        <span className="text-sm text-foreground-muted">{active.status}</span>
                                    </div>
                                    <p className="flex items-center gap-2 font-semibold text-accent">
                                        <CalendarDays size={19} />
                                        {active.date}
                                    </p>
                                </div>

                                <h3 className="text-[34px] font-bold leading-[1.05] tracking-tight text-foreground md:text-[42px]">
                                    {active.title}
                                </h3>

                                <div>
                                    <p className="mb-6 text-base leading-relaxed">{active.description}</p>
                                    <Link
                                        to="/events"
                                        className="group inline-flex items-center gap-2.5 font-bold text-accent no-underline hover:text-accent-hover"
                                    >
                                        View all events
                                        <span
                                            className="flex h-[34px] w-[34px] items-center justify-center rounded-full text-white transition-transform group-hover:translate-x-1"
                                            style={{ background: 'var(--grad)' }}
                                        >
                                            <ArrowRight size={17} />
                                        </span>
                                    </Link>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Home = () => (
    <div>
        <Hero />
        <StatsPanel />
        <WhatWeDo />

        <div id="inauguration">
            <CarouselSection
                label="Our Beginning"
                title="Our Inauguration"
                subtitle="A formal start to a student-led chapter built around technical excellence and shared responsibility."
                images={inauguralImages}
            />
        </div>

        <RecentEvents />
    </div>
);

export default Home;