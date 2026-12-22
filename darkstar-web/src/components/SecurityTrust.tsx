import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../data/darkstarData';

export default function SecurityTrust() {
    return (
        <section id="security" className="relative py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl"
                >
                    <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                        SECURITY &amp; PRIVACY
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                        Built for visibility, not guesswork.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                        Every private control stays behind Discord authentication, with transparent scoring and
                        full change history so your team always knows what changed and why.
                    </p>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {TRUST_HIGHLIGHTS.map((item, idx) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="glass-panel glass-panel-hover rounded-2xl p-5"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-300">
                                    <ShieldCheck className="h-4 w-4" />
                                </div>
                                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-gray-400">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}