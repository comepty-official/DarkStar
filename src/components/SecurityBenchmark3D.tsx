import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, SlidersHorizontal, RotateCcw, Sparkles } from 'lucide-react';

interface BotBenchmark {
    id: string;
    name: string;
    focus: string;
    features: string;
    paidPricing: string;
    /** Illustrative benchmark score (0-100) for visual comparison */
    score: number;
    /** Illustrative monthly paid cost in USD for chart height comparison */
    monthlyCost: number;
    isDarkstar?: boolean;
}

const BENCHMARKS: BotBenchmark[] = [
    {
        id: 'darkstar',
        name: 'Darkstar',
        focus: 'Unified Anti-Nuke + Incident Graph',
        features: 'Anti-nuke, raid shield, auto-mod, tickets, safe changes, audit trail',
        paidPricing: '$0 / Free core',
        score: 96,
        monthlyCost: 0,
        isDarkstar: true,
    },
    {
        id: 'wick',
        name: 'Wick',
        focus: 'Anti-raid & anti-nuke specialist',
        features: 'Anti-nuke, raid detection, join gate, verification, quarantine',
        paidPricing: '~$5/mo paid',
        score: 88,
        monthlyCost: 5,
    },
    {
        id: 'dyno',
        name: 'Dyno',
        focus: 'Moderation-first dashboard stack',
        features: 'Automod, warnings, timeouts, logs, custom commands',
        paidPricing: '~$4.17–$5/mo',
        score: 76,
        monthlyCost: 5,
    },
    {
        id: 'mee6',
        name: 'MEE6',
        focus: 'Starter + leveling suite',
        features: 'Moderation, automod, welcomes, leveling, custom commands',
        paidPricing: '~$11.95–$11.99/mo',
        score: 68,
        monthlyCost: 12,
    },
    {
        id: 'carl-bot',
        name: 'Carl-bot',
        focus: 'Moderation + utilities',
        features: 'Automod, modlogs, reaction roles, custom commands, event logs',
        paidPricing: '~$5–$7.99/mo',
        score: 74,
        monthlyCost: 8,
    },
    {
        id: 'security-bot',
        name: 'Security Bot',
        focus: 'Baseline server guard',
        features: 'Anti-raid, verification, logging, lock controls',
        paidPricing: 'Paid tiers vary',
        score: 71,
        monthlyCost: 6,
    },
];

export default function SecurityBenchmark3D() {
    const [yaw, setYaw] = useState<number>(-16);
    const [pitch, setPitch] = useState<number>(14);
    const [selectedId, setSelectedId] = useState<string>('darkstar');
    const [metric, setMetric] = useState<'coverage' | 'value'>('coverage');

    const selected = BENCHMARKS.find((b) => b.id === selectedId) ?? BENCHMARKS[0];

    const barHeight = (bot: BotBenchmark) => {
        if (metric === 'coverage') {
            return Math.max(28, bot.score * 2.1);
        }
        // Free-value index: Darkstar maxes out, paid tiers scale down
        const valueScore = bot.isDarkstar ? 100 : Math.max(24, 92 - bot.monthlyCost * 5);
        return Math.max(28, valueScore * 2.1);
    };

    return (
        <section id="benchmark" className="relative overflow-hidden py-16 sm:py-24">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[140px]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                            3D SECURITY BENCHMARK
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                            Outpaces 5 platforms —{' '}
                            <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#38BDF8] bg-clip-text text-transparent">
                                free at the core.
                            </span>
                        </h2>
                        <p className="mt-2 text-sm text-gray-300 sm:text-base">
                            Drag the 3D graph controls to inspect coverage and free-tier value across all six
                            stacks. Illustrative comparison only.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#0A0A0F] p-1">
                        <button
                            type="button"
                            onClick={() => setMetric('coverage')}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${metric === 'coverage'
                                    ? 'bg-purple-500/25 text-white border border-purple-400/40'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Coverage Index
                        </button>
                        <button
                            type="button"
                            onClick={() => setMetric('value')}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${metric === 'value'
                                    ? 'bg-sky-500/25 text-white border border-sky-400/40'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Free Value
                        </button>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* 3D Graph Stage */}
                    <div className="glass-panel rounded-3xl border border-purple-500/25 p-5 sm:p-7 lg:col-span-8">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
                                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                                Darkstar leads all 5 · Free tier
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setYaw(-16);
                                    setPitch(14);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 transition hover:border-purple-400/40 hover:text-white"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                Reset angle
                            </button>
                        </div>

                        <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050508]/90 [perspective:1100px] sm:h-[360px]">
                            <motion.div
                                animate={{ rotateY: yaw, rotateX: pitch }}
                                transition={{ type: 'spring', stiffness: 150, damping: 22 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className="relative flex h-60 w-full max-w-2xl items-end justify-around gap-2 px-4 pb-6 sm:gap-4 sm:px-8"
                            >
                                {/* 3D Floor Grid */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-2 bottom-0 h-28 rounded-xl border border-purple-500/20 bg-gradient-to-t from-purple-600/15 to-transparent"
                                    style={{ transform: 'rotateX(72deg) translateZ(-24px)' }}
                                />

                                {BENCHMARKS.map((bot) => {
                                    const height = barHeight(bot);
                                    const isSelected = bot.id === selectedId;
                                    const displayMetric =
                                        metric === 'coverage'
                                            ? `${bot.score}`
                                            : bot.isDarkstar
                                                ? 'FREE'
                                                : bot.paidPricing.split(' ')[0];

                                    return (
                                        <button
                                            key={bot.id}
                                            type="button"
                                            onClick={() => setSelectedId(bot.id)}
                                            className="group relative flex flex-1 flex-col items-center focus:outline-none"
                                        >
                                            <span
                                                className={`mb-2 font-mono text-[11px] font-bold sm:text-xs ${bot.isDarkstar ? 'text-sky-300' : 'text-gray-300'
                                                    }`}
                                            >
                                                {displayMetric}
                                            </span>

                                            <motion.div
                                                animate={{ height }}
                                                transition={{ type: 'spring', stiffness: 190, damping: 22 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className={`relative w-full max-w-[68px] rounded-t-xl border transition ${bot.isDarkstar
                                                        ? 'border-sky-300/70 bg-gradient-to-t from-[#6D28D9] via-[#8B5CF6] to-[#38BDF8] shadow-[0_0_30px_rgba(139,92,246,0.65)]'
                                                        : isSelected
                                                            ? 'border-purple-400/70 bg-gradient-to-t from-purple-900/70 to-purple-500/50'
                                                            : 'border-white/15 bg-gradient-to-t from-[#141420] to-purple-500/25 group-hover:border-purple-400/50'
                                                    }`}
                                            />

                                            <span
                                                className={`mt-3 truncate max-w-[76px] text-[11px] font-semibold sm:text-xs ${bot.isDarkstar
                                                        ? 'text-white'
                                                        : isSelected
                                                            ? 'text-purple-200'
                                                            : 'text-gray-400'
                                                    }`}
                                            >
                                                {bot.name}
                                            </span>
                                        </button>
                                    );
                                })}
                            </motion.div>
                        </div>

                        {/* Draggable 3D Graph Sliders */}
                        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-white/10 bg-[#050508]/80 px-4 py-3">
                                <div className="mb-1.5 flex items-center justify-between text-xs">
                                    <span className="inline-flex items-center gap-1.5 text-gray-300">
                                        <SlidersHorizontal className="h-3.5 w-3.5 text-purple-400" />
                                        Drag Yaw (Left / Right)
                                    </span>
                                    <span className="font-mono text-purple-300">{yaw}°</span>
                                </div>
                                <input
                                    type="range"
                                    min={-32}
                                    max={32}
                                    value={yaw}
                                    onChange={(e) => setYaw(Number(e.target.value))}
                                    aria-label="Rotate 3D security graph left or right"
                                    className="h-2 w-full cursor-grab appearance-none rounded-lg bg-white/10 accent-purple-500"
                                />
                            </div>

                            <div className="rounded-xl border border-white/10 bg-[#050508]/80 px-4 py-3">
                                <div className="mb-1.5 flex items-center justify-between text-xs">
                                    <span className="inline-flex items-center gap-1.5 text-gray-300">
                                        <SlidersHorizontal className="h-3.5 w-3.5 text-sky-400" />
                                        Drag Pitch (Tilt)
                                    </span>
                                    <span className="font-mono text-sky-300">{pitch}°</span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={28}
                                    value={pitch}
                                    onChange={(e) => setPitch(Number(e.target.value))}
                                    aria-label="Tilt 3D security graph up or down"
                                    className="h-2 w-full cursor-grab appearance-none rounded-lg bg-white/10 accent-sky-400"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Selected Stack Inspector (No external links) */}
                    <div className="glass-panel flex flex-col justify-between rounded-3xl border border-white/10 p-6 lg:col-span-4">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-[0.18em] text-purple-400">
                                    Selected Stack
                                </span>
                                <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-200">
                                    {selected.paidPricing}
                                </span>
                            </div>

                            <h3 className="mt-4 flex items-center gap-2 font-display text-2xl font-bold text-white">
                                <ShieldCheck className="h-6 w-6 text-purple-400" />
                                {selected.name}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-purple-200">{selected.focus}</p>
                            <p className="mt-4 text-sm leading-relaxed text-gray-400">{selected.features}</p>

                            <div className="mt-6 rounded-2xl border border-white/10 bg-[#050508]/80 p-4">
                                <div className="flex items-center justify-between text-xs text-gray-400">
                                    <span>Security Benchmark Score</span>
                                    <span className="font-mono text-base font-bold text-white">
                                        {selected.score} / 100
                                    </span>
                                </div>
                                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                        animate={{ width: `${selected.score}%` }}
                                        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                                        className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-1.5">
                            {BENCHMARKS.map((bot) => (
                                <button
                                    key={bot.id}
                                    type="button"
                                    onClick={() => setSelectedId(bot.id)}
                                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${bot.id === selectedId
                                            ? 'border-purple-400/60 bg-purple-500/20 text-white'
                                            : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {bot.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}