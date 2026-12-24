import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Github, Twitter, Mail } from 'lucide-react';
import { boardMembers, facultyAdvisors } from '../data';
import BatchTabs from '../components/BatchTabs';
import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Avatar from '../components/Avatar';

const socialIcons = {
    linkedin: Linkedin,
    github: Github,
    twitter: Twitter,
    email: Mail,
};

const Board = () => {
    const batches = boardMembers.map(b => b.batch);
    const currentBatch = boardMembers.find(b => b.isCurrent)?.batch || batches[0];
    const [activeBatch, setActiveBatch] = useState(currentBatch);

    const activeBatchInfo = boardMembers.find(b => b.batch === activeBatch);
    const activeMembers = activeBatchInfo?.members || [];

    // 2026-2027 has the same faculty advisors as 2025-2026
    const activeAdvisors = facultyAdvisors[activeBatch]
        || (activeBatch === '2026-2027' ? facultyAdvisors['2025-2026'] : [])
        || [];

    
    const threePerRow = activeMembers.length % 4 === 1;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.96, y: 20 },
        show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.3 } }
    };

    return (
        <div className="min-h-screen pt-28 md:pt-40 pb-20 relative overflow-hidden">
            <div className="container relative z-10">
                <div className="mb-16">
                    <PageHeader
                        path="NCSE://BOARD"
                        title="Meet the"
                        accent="Board"
                        subtitle="The student leaders who keep the chapter organized, technical, and moving."
                        badge={activeBatchInfo?.isCurrent ? 'CURRENT BOARD' : undefined}
                    />
                </div>

                {/* Faculty Advisors Section */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <SectionTitle
                            title="Faculty Advisors"
                            subtitle="The mentors who guide, support, and oversee the activities of the student chapter."
                        />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
                        {activeAdvisors.map((advisor) => (
                            <motion.article
                                key={advisor.id}
                                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                                whileHover={{ y: -4 }}
                                className="gcard p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6"
                            >
                                <Avatar src={advisor.photo} name={advisor.name} size={104} />
                                <div className="flex flex-col text-center sm:text-left h-full">
                                    <span className="font-mono text-accent text-xs mb-1 tracking-wider uppercase font-semibold">
                                        {advisor.role}
                                    </span>
                                    <h3 className="text-xl font-bold text-foreground mb-1">{advisor.name}</h3>
                                    <p className="text-xs mb-3 font-medium">{advisor.designation}</p>
                                    <p className="text-sm mb-4 leading-relaxed">{advisor.bio}</p>

                                    {advisor.socials.email && (
                                        <div className="mt-auto flex justify-center sm:justify-start gap-4">
                                            <motion.a
                                                whileHover={{ scale: 1.06 }}
                                                whileTap={{ scale: 0.96 }}
                                                href={`mailto:${advisor.socials.email}`}
                                                aria-label={`${advisor.name} email`}
                                                className="text-accent hover:text-accent-hover transition-colors flex items-center gap-2 text-sm break-all"
                                            >
                                                <Mail size={17} className="shrink-0" />
                                                <span className="font-mono text-xs">{advisor.socials.email}</span>
                                            </motion.a>
                                        </div>
                                    )}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>

                <div className="w-full h-px bg-[linear-gradient(90deg,transparent,rgba(13,148,136,0.4),transparent)] my-16" />

                <BatchTabs batches={batches} activeBatch={activeBatch} setActiveBatch={setActiveBatch} />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeBatch}
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8"
                    >
                        {activeMembers.map((member) => (
                            <motion.article
                                key={member.id}
                                variants={itemVariants}
                                whileHover={{ y: -4 }}
                                className={`gcard w-[calc((100%-1rem)/2)] md:w-[calc((100%-3rem)/3)] ${threePerRow ? '' : 'lg:w-[calc((100%-4.5rem)/4)]'} p-4 md:p-6 text-center flex flex-col min-h-[330px]`}
                            >
                                {member.fullPhoto ? (
                                    // whole photo, with a blurred copy filling the sides
                                    <div className="relative mb-5 h-72 w-full flex-none overflow-hidden rounded-2xl">
                                        <img src={member.photo} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
                                        <img src={member.photo} alt={member.name} loading="lazy" className="relative h-full w-full object-contain" />
                                    </div>
                                ) : (
                                    <Avatar src={member.photo} name={member.name} size={104} className="mx-auto mb-5" />
                                )}
                                <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{member.name}</h3>
                                <p className="font-mono text-accent text-xs md:text-sm mb-3">{member.role}</p>
                                <p className="hidden md:block text-sm mb-5">{member.bio}</p>

                                <div className="mt-auto flex justify-center gap-4">
                                    {Object.entries(member.socials).map(([key, value]) => {
                                        const Icon = socialIcons[key];
                                        if (!Icon || !value) return null;
                                        const href = key === 'email' ? `mailto:${value}` : value;

                                        return (
                                            <motion.a
                                                key={key}
                                                whileHover={{ scale: 1.16 }}
                                                whileTap={{ scale: 0.94 }}
                                                href={href}
                                                aria-label={`${member.name} ${key}`}
                                                target={key === 'email' ? undefined : '_blank'}
                                                rel={key === 'email' ? undefined : 'noreferrer'}
                                                className="text-accent hover:text-accent-hover transition-colors"
                                            >
                                                <Icon size={19} />
                                            </motion.a>
                                        );
                                    })}
                                </div>
                            </motion.article>
                        ))}
                    </motion.div>
                </AnimatePresence>

                {activeMembers.length === 0 && (
                    <div className="py-12 text-center">
                        No board members found for this batch.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Board;