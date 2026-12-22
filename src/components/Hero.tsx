import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { DISCORD_LINKS } from '../config/links';
import { HERO_STATUS_PILLS } from '../data/darkstarData';

const toneClasses: Record<'purple' | 'cyan' | 'green', string> = {
    purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    cyan: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    green: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

const dotClasses: Record<'purple' | 'cyan' | 'green', string> = {
    purple: 'bg-purple-400',
    cyan: 'bg-sky-400',
    green: 'bg-emerald-400',
};

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            <img
                src={`${import.meta.env.BASE_URL}stars-bg.gif`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050508]/60 via-[#050508]/35 to-[#050508]" />

            <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-purple-600/30 blur-[120px]"
            />
            <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-indigo-500/25 blur-[110px]"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-7"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-200">
                        <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
                        Discord authentication · Server owners stay in control
                    </div>

                    <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Security that keeps your community{' '}
                        <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#38BDF8] bg-clip-text text-transparent">
                            one step ahead.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
                        Bring moderation, server protection and configuration into one focused control center.
                        Darkstar gives server teams clear tools to help manage risk and keep their communities
                        running smoothly.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href={DISCORD_LINKS.botInvite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-strong"
                        >
                            Continue with Discord
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href={DISCORD_LINKS.supportServer}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-purple-400/50 hover:bg-white/10"
                        >
                            Join Discord
                        </a>
                        <a
                            href="#capabilities"
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-purple-400/50 hover:bg-white/10"
                        >
                            Explore capabilities
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 28, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="lg:col-span-5"
                >
                    <div className="glass-panel relative rounded-2xl p-6 shadow-glow">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-[#0A0A0F] p-1">
                                    <img
                                        src={`${import.meta.env.BASE_URL}logo.png`}
                                        alt="Darkstar control center emblem"
                                        className="h-full w-full rounded-lg object-contain"
                                    />
                                </div>
                                <div>
                                    <p className="font-display text-sm font-semibold text-white">
                                        Darkstar Control Center
                                    </p>
                                    <p className="text-xs text-gray-400">Protection &amp; moderation telemetry</p>
                                </div>
                            </div>
                            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-gray-300">
                                Illustrative preview
                            </span>
                        </div>

                        <div className="mt-5 space-y-3">
                            {HERO_STATUS_PILLS.map((pill, idx) => (
                                <motion.div
                                    key={pill.label}
                                    initial={{ opacity: 0, x: 16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.45, delay: 0.3 + idx * 0.08 }}
                                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0A0F]/80 px-4 py-3"
                                >
                                    <span className="text-sm text-gray-300">{pill.label}</span>
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${toneClasses[pill.tone]}`}
                                    >
                                        <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${dotClasses[pill.tone]}`} />
                                        {pill.value}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}