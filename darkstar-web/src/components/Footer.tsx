import { Mail, ArrowUpRight, MessageSquare } from 'lucide-react';
import { DISCORD_LINKS } from '../config/links';

export default function Footer() {
    return (
        <footer id="contact" className="border-t border-white/10 bg-[#0A0A0F]/90">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/30 bg-[#050508] p-1">
                                <img
                                    src={`${import.meta.env.BASE_URL}logo.png`}
                                    alt="Darkstar logo"
                                    className="h-full w-full rounded-lg object-contain"
                                />
                            </div>
                            <span className="font-display text-lg font-bold tracking-wider text-white">
                                DARKSTAR
                            </span>
                        </div>
                        <p className="mt-3 max-w-xs text-sm text-gray-400">
                            Discord moderation, server protection and security management.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                            Contact us
                        </h3>
                        <div className="mt-3 flex flex-col gap-2.5">
                            <a
                                href="mailto:darkstarbot.support@gmail.com"
                                className="inline-flex items-center gap-2 text-sm text-gray-200 transition hover:text-purple-300"
                            >
                                <Mail className="h-4 w-4 text-purple-400" />
                                darkstarbot.support@gmail.com
                            </a>
                            <a
                                href={DISCORD_LINKS.supportServer}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-gray-200 transition hover:text-purple-300"
                            >
                                <MessageSquare className="h-4 w-4 text-purple-400" />
                                Discord Support Server
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                            Information
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm">
                            <li>
                                <a
                                    href="#terms"
                                    className="inline-flex items-center gap-1 text-gray-300 transition hover:text-white"
                                >
                                    Terms of Service <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#privacy"
                                    className="inline-flex items-center gap-1 text-gray-300 transition hover:text-white"
                                >
                                    Privacy Policy <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>© Darkstar · Discord security and management</p>
                    <div className="flex flex-wrap items-center gap-3">
                        <a href="#capabilities" className="hover:text-white">
                            Capabilities
                        </a>
                        <span>·</span>
                        <a
                            href={DISCORD_LINKS.botInvite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white"
                        >
                            Invite Bot
                        </a>
                        <span>·</span>
                        <a
                            href={DISCORD_LINKS.supportServer}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white"
                        >
                            Support Server
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}