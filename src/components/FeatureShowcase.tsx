import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ShieldAlert,
    ShieldCheck,
    Ban,
    Users,
    Radar,
    Gavel,
    SlidersHorizontal,
    AlertTriangle,
    Lock,
    Ticket,
} from 'lucide-react';

interface FeedEvent {
    id: number;
    actor: string;
    action: string;
    target: string;
    time: string;
    type: 'safe' | 'danger' | 'warn';
}

interface ShowcaseModule {
    id: string;
    label: string;
    badge: string;
    title: string;
    description: string;
    pills: { label: string; highlight?: boolean }[];
    events: FeedEvent[];
}

const SHOWCASE_MODULES: ShowcaseModule[] = [
    {
        id: 'anti-nuke',
        label: 'Anti Nuke',
        badge: 'Anti-Nuke Safeguards',
        title: 'Anti Nuke',
        description:
            'Darkstar monitors sensitive staff and server activity in real time, reacting the moment suspicious patterns cross your thresholds. Stop destructive actions early and keep your community intact.',
        pills: [
            { label: 'Bans / Kicks Monitoring' },
            { label: 'Channel Creations / Deletions' },
            { label: 'Role Creations / Deletions' },
            { label: 'Webhook Creations / Deletions', highlight: true },
        ],
        events: [
            { id: 1, actor: 'Darkstar', action: 'quarantined', target: 'fnaki', time: '5s ago', type: 'safe' },
            { id: 2, actor: 'fnaki', action: 'banned', target: 'katemoon', time: '5s ago', type: 'danger' },
            { id: 3, actor: 'fnaki', action: 'banned', target: 'Mobilfan', time: '7s ago', type: 'danger' },
            { id: 4, actor: 'fnaki', action: 'banned', target: 'Mabelyn', time: '8s ago', type: 'danger' },
        ],
    },
    {
        id: 'raid-protection',
        label: 'Raid Shield',
        badge: 'Raid Protection',
        title: 'Raid Shield',
        description:
            'Detect sudden bursts of suspicious joins before they flood your channels. Darkstar raises verification gates and flags coordinated accounts automatically.',
        pills: [
            { label: 'Join-Rate Spike Detection' },
            { label: 'Account Age Checks' },
            { label: 'Auto Verification Gate', highlight: true },
            { label: 'Emergency Channel Lock' },
        ],
        events: [
            { id: 1, actor: 'Darkstar', action: 'enabled', target: 'Strict Gate', time: '2s ago', type: 'safe' },
            { id: 2, actor: 'Raid Monitor', action: 'flagged', target: '18 joins / 10s', time: '3s ago', type: 'warn' },
            { id: 3, actor: 'Verification', action: 'held', target: 'new_user_902', time: '4s ago', type: 'warn' },
            { id: 4, actor: 'Darkstar', action: 'alerted', target: '#mod-logs', time: '4s ago', type: 'safe' },
        ],
    },
    {
        id: 'automod',
        label: 'Auto-Mod',
        badge: 'Scam Shield & Auto-Mod',
        title: 'Scam Shield',
        description:
            'Keep spam, phishing links, and unwanted mentions out of chat without micromanaging every channel. Tune thresholds and route alerts to your chosen log channel.',
        pills: [
            { label: 'Phishing & Scam Links', highlight: true },
            { label: 'Spam & Flood Limits' },
            { label: 'Mass Mention Protection' },
            { label: 'Custom Action Routing' },
        ],
        events: [
            { id: 1, actor: 'Scam Shield', action: 'blocked', target: 'free-nitro.xyz', time: '6s ago', type: 'safe' },
            { id: 2, actor: 'user_44', action: 'posted', target: 'suspicious link', time: '6s ago', type: 'danger' },
            { id: 3, actor: 'Auto-Mod', action: 'muted', target: 'spam_bot_12', time: '14s ago', type: 'warn' },
            { id: 4, actor: 'Audit Log', action: 'recorded', target: 'Case #1042', time: '15s ago', type: 'safe' },
        ],
    },
    {
        id: 'moderation',
        label: 'Moderation',
        badge: 'Moderation & Tickets',
        title: 'Moderation Hub',
        description:
            'Handle everyday moderation cleanly with structured cases, timed jail, member appeals, and persistent support tickets with exportable HTML transcripts.',
        pills: [
            { label: 'Case Archive' },
            { label: 'Timed Jail & Appeals', highlight: true },
            { label: 'Support Tickets' },
            { label: 'HTML Transcripts' },
        ],
        events: [
            { id: 1, actor: 'Ticket #089', action: 'exported', target: 'transcript.html', time: '1m ago', type: 'safe' },
            { id: 2, actor: 'Mod Team', action: 'jailed', target: 'alex_dev (2h)', time: '3m ago', type: 'warn' },
            { id: 3, actor: 'Appeal #14', action: 'submitted', target: 'Staff queue', time: '9m ago', type: 'warn' },
            { id: 4, actor: 'Evidence Vault', action: 'saved', target: 'Note attached', time: '12m ago', type: 'safe' },
        ],
    },
];

const tabIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'anti-nuke': ShieldAlert,
    'raid-protection': Users,
    automod: Radar,
    moderation: Gavel,
};

export default function FeatureShowcase() {
    const [activeId, setActiveId] = useState<string>(SHOWCASE_MODULES[0].id);
    const [tilt, setTilt] = useState<number>(-8);
    const [isDragging, setIsDragging] = useState(false);

    const active = SHOWCASE_MODULES.find((m) => m.id === activeId) ?? SHOWCASE_MODULES[0];

    const renderEventIcon = (type: FeedEvent['type'], id: string) => {
        if (type === 'safe') return <ShieldCheck className="h-4 w-4" />;
        if (type === 'warn') return id === 'moderation' ? <Ticket className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />;
        return id === 'anti-nuke' ? <Ban className="h-4 w-4" /> : <Lock className="h-4 w-4" />;
    };

    return (
        <section className="relative overflow-hidden py-16 sm:py-24">
            <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-purple-600/25 blur-[130px]" />
            <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-sky-500/15 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
                {/* Switchable module tabs (mobile scrollable) */}
                <div className="mb-10 flex gap-2 overflow-x-auto pb-2 sm:justify-center sm:overflow-visible">
                    {SHOWCASE_MODULES.map((mod) => {
                        const Icon = tabIconMap[mod.id] ?? ShieldCheck;
                        const isActive = mod.id === activeId;
                        return (
                            <button
                                key={mod.id}
                                type="button"
                                onClick={() => setActiveId(mod.id)}
                                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${isActive
                                        ? 'border-purple-400/60 bg-purple-500/20 text-white shadow-glow'
                                        : 'border-white/10 bg-white/5 text-gray-300 hover:border-purple-400/40 hover:text-white'
                                    }`}
                            >
                                <Icon className={`h-4 w-4 ${isActive ? 'text-purple-300' : 'text-gray-400'}`} />
                                {mod.label}
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    {/* LEFT: 3D Tilted Feed Card */}
                    <div className="lg:col-span-6 [perspective:1200px]">
                        <motion.div
                            animate={{
                                rotateY: tilt,
                                rotateX: isDragging ? 4 : 2,
                                scale: isDragging ? 1.02 : 1,
                            }}
                            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="relative mx-auto max-w-lg rounded-3xl border border-purple-500/30 bg-[#0A0A0F]/95 p-5 shadow-[0_25px_70px_-15px_rgba(139,92,246,0.45)] sm:p-6"
                        >
                            <motion.div
                                animate={{ y: [0, -8, 0], rotate: [12, 22, 12] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                                className="pointer-events-none absolute -right-4 top-8 h-10 w-10 rounded-lg border border-sky-400/50 bg-gradient-to-br from-purple-500/40 to-sky-400/40 shadow-glow backdrop-blur-sm"
                            />
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                className="pointer-events-none absolute -bottom-3 -right-3 h-7 w-7 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] opacity-80 blur-[1px]"
                            />

                            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-purple-300">
                                    {active.label} Feed
                                </span>
                                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-gray-400">
                                    Illustrative preview
                                </span>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={active.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.25 }}
                                    className="space-y-3"
                                >
                                    {active.events.map((ev, idx) => {
                                        const isSafe = ev.type === 'safe';
                                        const isWarn = ev.type === 'warn';
                                        return (
                                            <motion.div
                                                key={ev.id}
                                                initial={{ opacity: 0, x: -14 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                                whileHover={{ x: 6, scale: 1.015 }}
                                                className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition ${isSafe
                                                        ? 'border-purple-400/50 bg-gradient-to-r from-purple-500/20 via-[#111118] to-[#0A0A0F] shadow-glow'
                                                        : isWarn
                                                            ? 'border-sky-400/30 bg-[#111118]/90 hover:border-sky-400/50'
                                                            : 'border-white/10 bg-[#111118]/90 hover:border-rose-500/40'
                                                    }`}
                                            >
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <div
                                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${isSafe
                                                                ? 'border-purple-400/40 bg-purple-500/20 text-purple-300'
                                                                : isWarn
                                                                    ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
                                                                    : 'border-rose-500/40 bg-rose-500/15 text-rose-400'
                                                            }`}
                                                    >
                                                        {renderEventIcon(ev.type, active.id)}
                                                    </div>
                                                    <p className="truncate text-sm font-medium text-white sm:text-base">
                                                        <span className="font-semibold text-white">{ev.actor}</span>{' '}
                                                        <span
                                                            className={`font-bold ${isSafe
                                                                    ? 'bg-gradient-to-r from-purple-300 to-sky-300 bg-clip-text text-transparent'
                                                                    : isWarn
                                                                        ? 'text-sky-300'
                                                                        : 'text-rose-400'
                                                                }`}
                                                        >
                                                            {ev.action}
                                                        </span>{' '}
                                                        <span className="text-gray-200">{ev.target}</span>
                                                    </p>
                                                </div>
                                                <span className="ml-3 shrink-0 text-[11px] text-gray-500 sm:text-xs">
                                                    {ev.time}
                                                </span>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            </AnimatePresence>

                            {/* Draggable Left / Right 3D Control Bar */}
                            <div className="mt-6 rounded-xl border border-white/10 bg-[#050508]/80 px-4 py-3">
                                <div className="mb-2 flex items-center justify-between text-xs">
                                    <span className="inline-flex items-center gap-1.5 font-medium text-gray-300">
                                        <SlidersHorizontal className="h-3.5 w-3.5 text-purple-400" />
                                        Drag to rotate 3D preview
                                    </span>
                                    <span className="font-mono text-purple-300">{tilt}°</span>
                                </div>
                                <input
                                    type="range"
                                    min={-18}
                                    max={18}
                                    step={1}
                                    value={tilt}
                                    onChange={(e) => setTilt(Number(e.target.value))}
                                    onPointerDown={() => setIsDragging(true)}
                                    onPointerUp={() => setIsDragging(false)}
                                    onPointerLeave={() => setIsDragging(false)}
                                    aria-label="Rotate 3D preview left or right"
                                    className="h-2 w-full cursor-grab appearance-none rounded-lg bg-white/10 accent-purple-500 active:cursor-grabbing"
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT: Module Details */}
                    <div className="lg:col-span-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-300">
                                    {active.badge}
                                </div>

                                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                                    {active.title}
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
                                    {active.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2.5">
                                    {active.pills.map((pill) => (
                                        <span
                                            key={pill.label}
                                            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:text-sm ${pill.highlight
                                                    ? 'border-sky-400/40 bg-gradient-to-r from-purple-500/20 to-sky-500/20 text-sky-200 shadow-glow'
                                                    : 'border-purple-500/30 bg-purple-500/10 text-purple-200'
                                                }`}
                                        >
                                            {pill.label}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}