import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DISCORD_LINKS } from '../config/links';
import { NAV_LINKS } from '../data/darkstarData';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeHref, setActiveHref] = useState<string>('');

    useEffect(() => {
        const sectionIds = NAV_LINKS
            .map((link) => link.href)
            .filter((href) => href.startsWith('#') && href.length > 1)
            .map((href) => href.slice(1));

        const onScroll = () => {
            setScrolled(window.scrollY > 24);

            const offset = window.scrollY + 140;
            let current = '';
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= offset) {
                    current = `#${id}`;
                }
            }
            setActiveHref(current);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);

    const navigateToHash = (href: string) => {
        setOpen(false);

        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (!href.startsWith('#')) {
            window.location.assign(href);
            return;
        }

        const id = href.slice(1);
        const target = document.getElementById(id);
        if (!target) return;

        window.history.replaceState(null, '', href);
        setActiveHref(href);

        // Wait a frame so mobile menu collapse doesn't fight the scroll
        requestAnimationFrame(() => {
            const headerOffset = 88;
            const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        });
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                ? 'border-b border-white/10 bg-[#050508]/85 backdrop-blur-xl'
                : 'border-b border-transparent bg-transparent'
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        navigateToHash('#');
                    }}
                    className="group flex items-center gap-3"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/30 bg-[#0A0A0F] p-1 shadow-glow transition group-hover:border-purple-400/60">
                        <img
                            src={`${import.meta.env.BASE_URL}logo.png`}
                            alt="Darkstar logo"
                            className="h-full w-full rounded-lg object-contain"
                        />
                    </div>
                    <span className="font-display text-lg font-bold tracking-tight text-white">
                        Darkstar
                    </span>
                </a>

                <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
                    {NAV_LINKS.map((link) => {
                        const isActive = activeHref === link.href;
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigateToHash(link.href);
                                }}
                                aria-current={isActive ? 'page' : undefined}
                                className={`relative py-1 text-sm font-medium transition ${isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                {link.label}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active-pill"
                                        className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#A855F7] to-[#38BDF8]"
                                    />
                                )}
                            </a>
                        );
                    })}
                </nav>

                <div className="hidden md:block">
                    <a
                        href={DISCORD_LINKS.botInvite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 hover:shadow-glow-strong"
                    >
                        Add DarkStar Bot
                    </a>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-purple-400/40 md:hidden"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-b border-white/10 bg-[#0A0A0F]/95 backdrop-blur-xl md:hidden"
                    >
                        <div className="flex flex-col gap-2 px-4 py-5 sm:px-6">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeHref === link.href;
                                return (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            navigateToHash(link.href);
                                        }}
                                        className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                            ? 'border border-purple-400/30 bg-purple-500/20 text-white'
                                            : 'text-gray-200 hover:bg-white/5 hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                    </a>
                                );
                            })}
                            <a
                                href={DISCORD_LINKS.botInvite}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpen(false)}
                                className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
                            >
                                Add DarkStar Bot
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}