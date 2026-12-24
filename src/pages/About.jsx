import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, CalendarDays, Lightbulb, Target, Users } from 'lucide-react';
import clsx from 'clsx';
import { associationInfo, events } from '../data';
import HudPanel from '../components/HudPanel';
import SectionTitle from '../components/SectionTitle';

// Same stats as the Home page
const statItems = [
    { label: 'Members', value: 200, suffix: '+' },
    { label: 'Events conducted', value: 20, suffix: '+' },
    { label: 'Batches active', value: 4, suffix: '+' },
    { label: 'Current batch', value: 2026, suffix: '' },
];

const values = [
    { number: '01', label: 'Build', body: 'Ship practical work, learn from the process, and make technical ambition visible.' },
    { number: '02', label: 'Learn', body: 'Turn curiosity into repeatable engineering habits through workshops and peer review.' },
    { number: '03', label: 'Lead', body: 'Create space for students to organize, mentor, present, and make decisions.' },
    { number: '04', label: 'Share', body: 'Keep knowledge moving through talks, documentation, demos, and collaborative events.' },
];

const storyByBatch = {
    '2021-2022': {
        title: 'A Year Full of Energy and Excitement',
        description: 'NCSE opened with its inaugural function and quickly shaped its identity through coding, poster making, debate, and team-based quiz events.',
    },
    '2022-2023': {
        title: 'From Coding to Communication',
        description: 'Code Infinity, Web Mania, and Brain Teaser sharpened the technical track, while Presentilia added paper presentation and discussion.',
    },
    '2023-2024': {
        title: 'A Complete Student-Tech Calendar',
        description: 'A balanced season of pair coding, web design, poster design, crosswords and a mini project exhibition, closed by the valedictory.',
    },
    '2025-2026': {
        title: 'Competition Takes Centre Stage',
        description: 'CODE WARS 2.0, CTRL+QUIZ and TERMINERDS put coding, quick thinking and teamwork to the test.',
    },
    '2026-2027': {
        title: 'Technovanza \u201926',
        description: 'Ideathon 1.0 INFINOVA, Behind the Mask, Prompt Rush and MindSpark brought gaming, AI prompting and paper presentation to the national level symposium.',
    },
};

const timeline = events
    .filter((batch) => batch.events.length > 0)
    .sort((a, b) => a.batch.localeCompare(b.batch))
    .map((batch) => ({
        year: batch.batch,
        eventCount: batch.events.length,
        categories: [...new Set(batch.events.map((event) => event.category))],
        ...(storyByBatch[batch.batch] || {
            title: `The ${batch.batch} Season`,
            description: batch.events.map((event) => event.title).join(', '),
        }),
    }));

const CountUpNumber = ({ value, suffix, active }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) return;
        const frames = 60;
        let frame = 0;
        const interval = setInterval(() => {
            frame += 1;
            setCount(Math.round(value * (1 - Math.pow(1 - frame / frames, 3))));
            if (frame >= frames) clearInterval(interval);
        }, 1200 / frames);
        return () => clearInterval(interval);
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


const hoverCard = 'group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl';

const Shine = () => (
    <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-700 group-hover:left-[130%] motion-reduce:hidden"
    />
);

const StatsPanel = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

    return (
        <div ref={ref} className="container relative z-10 mb-24">
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-[34px] px-6 py-10 shadow-[0_40px_80px_rgba(6,53,58,0.35)] md:px-12 md:py-[52px]"
                style={{ background: 'linear-gradient(135deg, #06353A, #0A4C55 55%, #0B5A64)' }}
            >
                <div className="pointer-events-none absolute -right-28 -top-44 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.35),transparent)]" />
                <div className="relative mb-9 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.24em]">
                    <span className="text-[#5EEAD4]">{associationInfo.name} · In numbers</span>
                    <span className="text-[#99F6E4]">Batch {associationInfo.currentBatch}</span>
                </div>
                <div className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4">
                    {statItems.map(({ label, value, suffix }, index) => (
                        <div
                            key={label}
                            className={clsx(
                                'min-w-0',
                                index !== 0 && 'md:border-l md:border-white/20 md:pl-7 lg:pl-9',
                                index % 2 === 1 && 'border-l border-white/20 pl-6'
                            )}
                        >
                            <p className="font-numeral text-[52px] font-light leading-none text-white sm:text-6xl lg:text-[76px]">
                                <CountUpNumber value={value} suffix={suffix} active={inView} />
                            </p>
                            <p className="mt-4 text-base font-medium text-[#B8F0EA]">{label}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};


const TimelineNode = ({ year, title, description, eventCount, categories, index }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -36 : 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="relative md:grid md:grid-cols-2 md:gap-16 mb-10"
        >
            <div className={isEven ? 'md:col-start-1' : 'md:col-start-2'}>
                {/* gradient frame around a white card */}
                <div
                    className="group rounded-3xl p-[2px] shadow-[0_18px_40px_rgba(13,148,136,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    style={{ background: 'linear-gradient(135deg, #0D9488, #22D3EE 45%, #99F6E4)' }}
                >
                    <div className="relative overflow-hidden rounded-[22px] bg-white p-6 text-left md:p-7">
                        <Shine />
                        <span aria-hidden="true" className="pointer-events-none absolute bottom-1 right-3 font-mono text-5xl font-bold text-accent/[0.12]">
                            {year.slice(0, 4)}
                        </span>
                        <div className="relative flex items-center justify-between gap-3">
                            <span className="rounded-full bg-[linear-gradient(135deg,#06353A,#0B5A64)] px-4 py-1.5 font-mono text-sm font-semibold text-white">
                                {year}
                            </span>
                            <span className="flex items-baseline gap-1.5 text-accent">
                                <strong className="font-mono text-3xl leading-none">{eventCount}</strong>
                                <span className="text-xs font-semibold uppercase tracking-widest">events</span>
                            </span>
                        </div>
                        <h4 className="relative mt-5 text-xl font-bold text-foreground">{title}</h4>
                        <p className="relative mt-3 text-sm leading-relaxed">{description}</p>
                        <div className="relative mt-5 flex flex-wrap gap-2 border-t border-accent/15 pt-4">
                            {categories.map((category) => (
                                <span key={category} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                                    {category}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <span
                className="absolute left-[-39px] md:left-1/2 md:-translate-x-1/2 top-7 h-4 w-4 rounded-full border-4 border-white shadow-[0_0_0_1px_rgba(13,148,136,0.4),0_0_20px_rgba(34,211,238,0.6)]"
                style={{ background: 'var(--grad)' }}
            />
        </motion.div>
    );
};

// Closing section: one simple box
const ExploreBox = () => (
    <div className="container relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[36px] border border-accent/20 px-6 py-16 text-center shadow-[0_24px_60px_rgba(13,148,136,0.16)] md:px-14 md:py-20"
            style={{ background: 'linear-gradient(135deg, #FFFFFF, #E6FFFA 55%, #CFFAFE)' }}
        >
            {/* soft glows */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.3),transparent)]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.35),transparent)]" />

            <div className="relative">
                <h2 className="mb-4" style={{ color: '#082F33' }}>Want to explore our Events and Board?</h2>
                <p className="mx-auto mb-10 max-w-2xl" style={{ color: '#3F6D70' }}>
                    See what we have organised over the years and meet the students behind it.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    {[
                        { to: '/events', label: 'Explore Events', Icon: CalendarDays, style: 'border border-accent bg-accent text-white' },
                        { to: '/board', label: 'Meet the Board', Icon: Users, style: 'border border-accent/30 bg-white text-[#082F33]' },
                    ].map(({ to, label, Icon, style }) => (
                        <Link
                            key={to}
                            to={to}
                            className={clsx('group relative inline-flex items-center gap-4 overflow-hidden rounded-2xl py-2.5 pl-2.5 pr-6 font-bold no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent', style)}
                        >
                            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/40 transition-all duration-700 group-hover:left-[130%]" />
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0B5A64] shadow-sm transition-transform duration-300 group-hover:scale-110">
                                <Icon size={20} />
                            </span>
                            <span>{label}</span>
                            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                        </Link>
                    ))}
                </div>
            </div>
        </motion.div>
    </div>
);

const About = () => {
    return (
        <div className="min-h-screen pb-20 pt-28 md:pt-40 overflow-hidden relative">
            <div className="container relative z-10 mb-20">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                    <HudPanel path="NCSE://ABOUT">
                        <div className="px-6 pb-12 pt-20 md:px-14 md:pb-14 md:pt-[84px]">
                            <p className="font-mono text-accent text-sm tracking-widest mb-4">ABOUT THE CHAPTER</p>
                            <h1 className="mb-5">About <span className="gt">NCSE</span></h1>
                            <p className="text-lg md:text-xl max-w-3xl">
                                {associationInfo.tagline} We are a student-led technical association built around practical learning, shared leadership, and real project culture.
                            </p>
                        </div>
                    </HudPanel>
                </motion.div>
            </div>

            <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {[
                    { title: 'Our Mission', Icon: Target, text: associationInfo.mission },
                    { title: 'Our Vision', Icon: Lightbulb, text: 'To build an ecosystem where computing students bridge academic theory and industry practice through guided, hands-on work.' },
                ].map(({ title, Icon, text }) => (
                    <motion.div
                        key={title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={clsx('gcard p-8 md:p-11', hoverCard)}
                    >
                        <Shine />
                        <span className="icon-chip mb-6 h-[68px] w-[68px] rounded-[20px] transition-transform duration-300 group-hover:scale-110">
                            <Icon size={34} />
                        </span>
                        <h2 className="text-3xl font-bold mb-4">{title}</h2>
                        <p>{text}</p>
                    </motion.div>
                ))}
            </div>

            <StatsPanel />

            <div className="container relative z-10 mb-24">
                <div className="mb-12">
                    <SectionTitle
                        title="Values"
                        subtitle="The operating principles behind how the chapter learns, teaches, and organizes."
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {values.map((value, index) => (
                        <motion.article
                            key={value.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ delay: index * 0.06 }}
                            className={clsx('gcard p-7 min-h-[230px]', hoverCard)}
                        >
                            <Shine />
                            <p className="gt font-mono text-4xl font-bold leading-none mb-5">{value.number}</p>
                            <h3 className="text-2xl text-foreground font-bold mb-3">{value.label}</h3>
                            <p className="text-[0.95rem]">{value.body}</p>
                        </motion.article>
                    ))}
                </div>
            </div>

            <div className="container relative z-10 mb-24">
                <div className="mb-16">
                    <SectionTitle
                        center
                        title="Our Story"
                        subtitle="Built from the NCSE event archive, this timeline shows how the association grew from inauguration-led beginnings into a full technical, creative, and project-focused calendar."
                    />
                </div>
                <div className="relative max-w-5xl mx-auto pl-10 md:pl-0">
                    <div
                        className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[3px] rounded-full"
                        style={{ background: 'linear-gradient(180deg, #0D9488, #22D3EE, #34D399)' }}
                    />
                    {timeline.map((item, i) => (
                        <TimelineNode key={item.year} index={i} {...item} />
                    ))}
                </div>
            </div>

            <ExploreBox />
        </div>
    );
};

export default About;