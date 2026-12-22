import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, ShieldCheck, Hash } from 'lucide-react';

interface ChatMessage {
    id: string;
    sender: string;
    roleTag: string;
    time: string;
    text: string;
    isSelf?: boolean;
}

interface DmThread {
    id: string;
    name: string;
    handle: string;
    status: string;
    avatarBg: string;
    badge: string;
    messages: ChatMessage[];
}

const DM_THREADS: DmThread[] = [
    {
        id: 'simon',
        name: 'Simon',
        handle: 'Simon',
        status: 'Online · Server Owner',
        avatarBg: 'from-purple-500 to-sky-400',
        badge: 'Owner',
        messages: [
            {
                id: 'w1',
                sender: 'Simon',
                roleTag: 'OWNER',
                time: 'Today at 14:08',
                text: 'Switched our main server over to Darkstar last night, anti-nuke caught a rogue webhook test right away.',
            },
            {
                id: 'w2',
                sender: 'You',
                roleTag: 'STAFF',
                time: 'Today at 14:09',
                text: 'How did the dashboard and audit trail feel on mobile?',
                isSelf: true,
            },
            {
                id: 'w3',
                sender: 'Simon',
                roleTag: 'OWNER',
                time: 'Today at 14:10',
                text: 'Super clean. Safe Changes + ticket transcripts save us hours, and having the core stack free is wild.',
            },
        ],
    },
    {
        id: 'elena',
        name: 'Elena',
        handle: '@elena.skates',
        status: 'Online · Community Mod',
        avatarBg: 'from-violet-600 to-fuchsia-500',
        badge: 'Mod',
        messages: [
            {
                id: 'e1',
                sender: 'Elena',
                roleTag: 'MOD',
                time: 'Yesterday',
                text: 'Tried Darkstar for our event server,  raid shield held join spikes without breaking verification.',
            },
            {
                id: 'e2',
                sender: 'Elena',
                roleTag: 'MOD',
                time: 'Yesterday',
                text: 'Honestly really like how clear the incident timeline is.',
            },
        ],
    },
    {
        id: 'nico',
        name: 'Nico',
        handle: '@nico.dev',
        status: 'Idle · Admin',
        avatarBg: 'from-sky-500 to-indigo-500',
        badge: 'Admin',
        messages: [
            {
                id: 'n1',
                sender: 'Nico',
                roleTag: 'ADMIN',
                time: '2d ago',
                text: 'Scam Shield wiped three phishing DMs/links in the first hour. Zero guesswork.',
            },
        ],
    },
];

export default function DiscordFeedbackUi() {
    const [activeId, setActiveId] = useState<string>(DM_THREADS[0].id);
    const activeDm = DM_THREADS.find((d) => d.id === activeId) ?? DM_THREADS[0];

    return (
        <section id="reviews" className="relative py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                            DIRECT MESSAGES
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                            Teams using Darkstar
                        </h2>
                    </div>
                    <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                        Sample community notes
                    </span>
                </div>

                {/* Compact Discord-style DM Window */}
                <div className="glass-panel mx-auto max-w-4xl overflow-hidden rounded-2xl border border-purple-500/30 shadow-glow">
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                        {/* Left DM List (horizontal pill bar on mobile, sidebar on sm+) */}
                        <div className="border-b border-white/10 bg-[#0A0A0F]/95 p-3 sm:col-span-4 sm:border-b-0 sm:border-r">
                            <div className="mb-2.5 hidden items-center justify-between px-2 sm:flex">
                                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">
                                    <MessageSquare className="h-3.5 w-3.5 text-purple-400" />
                                    Direct Messages
                                </span>
                            </div>

                            <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0">
                                {DM_THREADS.map((dm) => {
                                    const isActive = dm.id === activeId;
                                    return (
                                        <button
                                            key={dm.id}
                                            type="button"
                                            onClick={() => setActiveId(dm.id)}
                                            className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left transition sm:w-full ${isActive
                                                ? 'border border-purple-400/40 bg-purple-500/20 text-white'
                                                : 'border border-transparent text-gray-400 hover:bg-white/5 hover:text-gray-200'
                                                }`}
                                        >
                                            <div
                                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${dm.avatarBg} text-xs font-bold text-white`}
                                            >
                                                {dm.name.slice(0, 1)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-semibold text-white sm:text-sm">
                                                    {dm.name}
                                                </p>
                                                <p className="hidden truncate text-[11px] text-gray-400 sm:block">
                                                    {dm.badge}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Chat Pane */}
                        <div className="flex flex-col bg-[#050508]/80 sm:col-span-8">
                            {/* Top DM Header */}
                            <div className="flex items-center justify-between border-b border-white/10 bg-[#0A0A0F]/80 px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                    <Hash className="h-4 w-4 text-purple-400" />
                                    <div>
                                        <p className="text-sm font-semibold text-white">{activeDm.name}</p>
                                        <p className="text-[11px] text-gray-400">{activeDm.status}</p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
                                    <ShieldCheck className="h-3 w-3 text-sky-300" />
                                    Verified
                                </span>
                            </div>

                            {/* Messages */}
                            <div className="min-h-[230px] space-y-3.5 p-4">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeDm.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-3.5"
                                    >
                                        {activeDm.messages.map((msg) => (
                                            <div key={msg.id} className="flex items-start gap-3">
                                                <div
                                                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${msg.isSelf
                                                        ? 'border border-purple-400/40 bg-purple-500/25'
                                                        : `bg-gradient-to-br ${activeDm.avatarBg}`
                                                        }`}
                                                >
                                                    {msg.sender.slice(0, 1)}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-xs font-semibold text-white sm:text-sm">
                                                            {msg.sender}
                                                        </span>
                                                        <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-purple-200">
                                                            {msg.roleTag}
                                                        </span>
                                                        <span className="text-[11px] text-gray-500">{msg.time}</span>
                                                    </div>
                                                    <p className="mt-1 rounded-xl border border-white/5 bg-[#0A0A0F]/90 px-3.5 py-2.5 text-xs leading-relaxed text-gray-200 sm:text-sm">
                                                        {msg.text}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}