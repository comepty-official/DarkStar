import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Gavel,
    ShieldAlert,
    ShieldCheck,
    BadgeCheck,
    Radar,
    History,
    Ticket,
    Clock,
    Terminal,
    Activity,
    KeyRound,
    GitCompareArrows,
    FolderLock,
    Workflow,
    Users,
    Lock,
    Gauge,
} from 'lucide-react';
import { CAPABILITIES, type CapabilityCategory } from '../data/darkstarData';

const iconRegistry: Record<string, React.ComponentType<{ className?: string }>> = {
    Gavel,
    ShieldAlert,
    ShieldCheck,
    BadgeCheck,
    Radar,
    History,
    Ticket,
    Clock,
    Terminal,
    Activity,
    KeyRound,
    GitCompareArrows,
    FolderLock,
    Workflow,
    Users,
    Lock,
    Gauge,
};

const FILTERS: { label: string; value: CapabilityCategory }[] = [
    { label: 'All capabilities', value: 'All' },
    { label: 'Moderation', value: 'Moderation' },
    { label: 'Protection', value: 'Protection' },
    { label: 'Intelligence', value: 'Intelligence' },
];

export default function ToolkitSection() {
    const [filter, setFilter] = useState<CapabilityCategory>('All');

    const visible =
        filter === 'All' ? CAPABILITIES : CAPABILITIES.filter((c) => c.category === filter);

    return (
        <section id="capabilities" className="relative py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl"
                >
                    <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                        THE DARKSTAR TOOLKIT
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                        More control. Less guesswork.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                        Purpose-built tools help server teams review activity, configure safeguards and manage
                        everyday moderation from one place.
                    </p>
                </motion.div>

                {/* Mobile-scrollable filter tabs */}
                <div className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
                    {FILTERS.map((item) => {
                        const active = filter === item.value;
                        return (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => setFilter(item.value)}
                                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${active
                                        ? 'border-purple-500/60 bg-purple-500/20 text-white shadow-glow'
                                        : 'border-white/10 bg-white/5 text-gray-300 hover:border-purple-400/40 hover:text-white'
                                    }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {/* 17 capability cards */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((cap, idx) => {
                        const Icon = iconRegistry[cap.icon] ?? ShieldCheck;
                        return (
                            <motion.article
                                key={cap.id}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-5 sm:p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-gray-400">
                                        {cap.category}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-display text-base font-bold text-white sm:text-lg">
                                    {cap.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-400">{cap.description}</p>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}