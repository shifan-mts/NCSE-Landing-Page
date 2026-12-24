import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Linkedin } from 'lucide-react';

const CONTACT_EMAIL = 'ncse@jerusalemengg.ac.in';

const INSTAGRAM_URL =
    'https://www.instagram.com/ncse_2k26?lqvp=MTJ0eGJwbnNwbzlubQ==';

const LINKEDIN_URL = 'https://www.linkedin.com/school/jerusalem-college-of-engineering---india/';

const COLLEGE_ADDRESS =
    'Jerusalem College of Engineering, Velachery Main Road, Narayanapuram, Pallikaranai, Chennai - 600100';

const MAP_LINK =
    'https://www.google.com/maps/search/?api=1&query=Jerusalem+College+of+Engineering+Pallikaranai+Chennai';

const MAP_EMBED =
    'https://maps.google.com/maps?q=Jerusalem%20College%20of%20Engineering%2C%20Pallikaranai%2C%20Chennai&z=16&output=embed';

const cardClass =
    'group relative overflow-hidden rounded-3xl bg-white/60 border border-white/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-white/90 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent no-underline';

// Light streak that sweeps across a card on hover
const Shine = () => (
    <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-700 group-hover:left-[130%] motion-reduce:hidden"
    />
);

const SocialButton = ({ icon: Icon, label, href, fill }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cardClass} flex items-center justify-start gap-5 p-6 sm:justify-center sm:gap-3 sm:p-4`}
    >
        <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent sm:h-10 sm:w-10 text-white transition-all duration-300 group-hover:scale-105 ${fill}`}>
            <Icon size={20} />
        </span>
        <span className="text-foreground text-sm font-medium tracking-widest">
            {label}
        </span>
    </a>
);

const Contact = () => {
    return (
        <section id="contact" className="min-h-screen pt-28 md:pt-40 pb-20 px-4 md:px-6">
            {/* Heading */}
            <div className="text-center mb-14">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                    Contact Us
                </h1>
                <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
                {/* Left card */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-3 glass rounded-[40px] p-6 md:p-10 flex flex-col gap-8
                    shadow-[0_0_50px_rgba(20,184,166,0.15)]"
                >
                    {/* Logo and name */}
                    <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
                        <motion.img
                            src="/images/ncse-logo.png"
                            alt="NCSE logo"
                            className="w-36 h-36 flex-none rounded-full object-contain"
                            animate={{
                                boxShadow: [
                                    '0 0 10px rgba(217,70,239,0.25)',
                                    '0 0 26px rgba(59,130,246,0.45)',
                                    '0 0 10px rgba(217,70,239,0.25)',
                                ],
                            }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        />

                        <div className="text-center sm:text-left">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-accent leading-tight">
                                ASSOCIATION OF
                                <br />
                                COMPUTER ENGINEERS
                            </h2>
                            <p className="mt-3 text-[10px] md:text-xs font-bold tracking-[4px] text-accent">
                                INNOVATING TODAY, LEADING TOMORROW
                            </p>
                        </div>
                    </div>

                    {/* Address */}
                    <a
                        href={MAP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${cardClass} flex items-center gap-5 p-6`}
                    >
                        <Shine />
                        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white text-accent shadow-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                            <MapPin size={20} className="group-hover:animate-bounce motion-reduce:animate-none" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-bold tracking-widest text-foreground-muted">
                                VENUE ADDRESS
                            </p>
                            <p className="mt-1 text-sm md:text-base font-medium leading-relaxed text-foreground">
                                {COLLEGE_ADDRESS}
                            </p>
                        </div>
                    </a>

                    {/* Email */}
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className={`${cardClass} flex items-center gap-5 p-6`}
                    >
                        <Shine />
                        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white text-accent shadow-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                            <Mail size={20} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                        </span>
                        <span className="min-w-0 break-all text-sm md:text-base font-medium text-foreground">
                            {CONTACT_EMAIL}
                        </span>
                    </a>

                    {/* Social links */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-4 mt-auto">
                        <SocialButton icon={Instagram} label="INSTAGRAM" href={INSTAGRAM_URL} fill="group-hover:bg-pink-600" />
                        <SocialButton icon={Linkedin} label="LINKEDIN" href={LINKEDIN_URL} fill="group-hover:bg-blue-700" />
                    </div>
                </motion.div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="lg:col-span-2 relative min-h-[450px] overflow-hidden rounded-[40px]
                    shadow-[0_0_50px_rgba(20,184,166,0.15)]"
                >
                    <iframe
                        title="Jerusalem College of Engineering location"
                        src={MAP_EMBED}
                        className="absolute inset-0 h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;