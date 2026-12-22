import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Shield, Gavel, Radar, BadgeCheck, History } from 'lucide-react';
import { DASHBOARD_TABS } from '../data/darkstarData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    overview: LayoutDashboard,
    moderation: Gavel,
    automod: Radar,
    protection: Shield,
    verification: BadgeCheck,
    audit: History,
};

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

export default function DashboardPreview() {
    const [activeId, setActiveId] = useState<string>(DASHBOARD_TABS[0].id);
    const activeTab = DASHBOARD_TABS.find((t) => t.id === activeId) ?? DASHBOARD_TABS[0];

    return (
        <section id="dashboard" className="relative py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                            DASHBOARD PREVIEW
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                            Protection overview
                        </h2>
                    </div>
                    <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                        Illustrative preview
                    </span>
                </motion.div>

                <div className="glass-panel overflow-hidden rounded-2xl border border-white/10 shadow-glow">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Sidebar / Mobile horizontal scroll tabs */}
                        <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#0A0A0F]/90 p-3 lg:col-span-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4">
                            {DASHBOARD_TABS.map((tab) => {
                                const Icon = iconMap[tab.id] ?? LayoutDashboard;
                                const isActive = tab.id === activeId;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveId(tab.id)}
                                        className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${isActive
                                                ? 'bg-purple-500/20 text-white border border-purple-500/40 shadow-glow'
                                                : 'border border-transparent text-gray-400 hover:bg-white/5 hover:text-gray-200'
                                            }`}
                                    >
                                        <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-purple-300' : 'text-gray-500'}`} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Active Panel */}
                        <div className="p-5 sm:p-8 lg:col-span-9">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <div className="border-b border-white/10 pb-5">
                                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                                            {activeTab.heading}
                                        </h3>
                                        <p className="mt-1.5 text-sm text-gray-400 sm:text-base">
                                            {activeTab.subtitle}
                                        </p>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        {activeTab.rows.map((row) => (
                                            <div
                                                key={row.name}
                                                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0A0A0F]/80 p-4 sm:flex-row sm:items-center sm:justify-between"
                                            >
                                                <div>
                                                    <p className="text-sm font-semibold text-white">{row.name}</p>
                                                    <p className="mt-0.5 text-xs text-gray-400">{row.detail}</p>
                                                </div>
                                                <span
                                                    className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${toneClasses[row.tone]}`}
                                                >
                                                    <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${dotClasses[row.tone]}`} />
                                                    {row.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}