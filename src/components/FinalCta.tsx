import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCta() {
    return (
        <section className="relative py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="glass-panel relative overflow-hidden rounded-3xl border border-purple-500/30 px-6 py-12 text-center shadow-glow sm:px-12 sm:py-16"
                >
                    <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-600/30 blur-[100px]" />

                    <h2 className="relative font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Your server. Your decisions.{' '}
                        <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#38BDF8] bg-clip-text text-transparent">
                            One control center.
                        </span>
                    </h2>
                    <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
                        Sign in with Discord to view manageable servers and configure Darkstar&apos;s available
                        protection settings. Private server controls remain behind authentication.
                    </p>
                    <div className="relative mt-8 flex justify-center">
                        <a
                            href="#dashboard"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6366F1] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-strong"
                        >
                            Open Darkstar Dashboard
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}