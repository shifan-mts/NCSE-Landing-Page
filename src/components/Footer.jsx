import { Github, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import { associationInfo } from '../data';

const INSTAGRAM_URL = 'https://www.instagram.com/ncse_2k26?lqvp=MTJ0eGJwbnNwbzlubQ==';

const socialLinks = [
    { key: 'instagram', label: 'Instagram', icon: Instagram, href: INSTAGRAM_URL },
    { key: 'github', label: 'GitHub', icon: Github, href: associationInfo.socials.github },
    { key: 'twitter', label: 'Twitter', icon: Twitter, href: associationInfo.socials.twitter },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: associationInfo.socials.linkedin },
    { key: 'email', label: 'Email', icon: Mail, href: `mailto:${associationInfo.socials.email}` },
];

const heading = 'mb-5 font-mono text-sm uppercase tracking-widest text-white';

const Footer = () => (
    <footer className="site-footer relative z-10 mt-auto overflow-hidden pt-12 pb-4">
        <div className="pointer-events-none absolute -right-24 -top-44 h-[400px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.28),transparent)]" />

        {/* same width as the navigation bar and hero box */}
        <div className="relative mx-auto max-w-[1108px] px-6">
            <div className="grid grid-cols-1 items-center gap-8 text-center md:grid-cols-[1.2fr_1fr] md:gap-24 md:text-left">
                <div className="mx-auto w-fit max-w-full text-center md:mx-0">
                    <img src="/images/ncse-logo.png" alt="NCSE logo" className="mx-auto mb-4 block h-24 w-24 rounded-full ring-2 ring-[#5EEAD4]/40" />
                    <p className="mb-4 w-0 min-w-full text-[0.95rem] leading-relaxed text-[#A5D5D0]">To cultivate technical excellence and collaboration among students through events, mentorship, and projects.</p>
                    <p className="font-mono text-sm text-[#7FB5B0]">{associationInfo.department}</p>
                    <a href={`mailto:${associationInfo.socials.email}`} className="mt-2 inline-block font-mono text-sm text-[#7FB5B0] no-underline transition-colors hover:text-[#5EEAD4]">
                        {associationInfo.socials.email}
                    </a>
                </div>

                <div className="md:max-w-sm md:justify-self-end">
                    <h4 className={heading}>Connect</h4>
                    <p className="mb-5 text-[0.95rem] leading-relaxed text-[#A5D5D0]">
                        Follow updates, projects, workshops, and chapter announcements.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                        {socialLinks.filter((link) => link.href).map(({ key, label, icon: Icon, href }) => (
                            <a
                                key={key}
                                href={href}
                                aria-label={label}
                                target={key === 'email' ? undefined : '_blank'}
                                rel={key === 'email' ? undefined : 'noreferrer'}
                                className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#5EEAD4]/40 bg-white/5 text-[#5EEAD4] transition-all duration-300 hover:-translate-y-1 hover:rounded-full hover:bg-[#5EEAD4] hover:text-[#06353A] hover:shadow-[0_0_22px_rgba(94,234,212,0.55)]"
                            >
                                <Icon size={19} className="transition-transform duration-300 group-hover:scale-110" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-1 border-t border-[#5EEAD4]/20 pt-4 text-center font-mono text-xs text-[#7FB5B0]">
                <p className="m-0">
                    &copy; {new Date().getFullYear()} {associationInfo.name} · {associationInfo.college} · All rights reserved
                </p>
                <p className="m-0 whitespace-nowrap">
                    Made with <span className="text-[#5EEAD4]">❤️</span> by{' '}
                    <a href="https://www.linkedin.com/in/shifan-mts/" target="_blank" rel="noreferrer" className="font-semibold text-[#5EEAD4] no-underline hover:underline">
                        Mohamed Shifan A
                    </a>
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;