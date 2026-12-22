import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../data/darkstarData';

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="relative border-t border-white/10 bg-[#0A0A0F]/60 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl"
                >
                    <p className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                        GETTING STARTED
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                        Set up. Sign in. Stay in control.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                        Darkstar keeps the management experience straightforward while your Discord server
                        remains the source of truth.
                    </p>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {HOW_IT_WORKS_STEPS.map((step, idx) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: idx * 0.1 }}
                            className="glass-panel glass-panel-hover rounded-2xl p-6"
                        >
                            <span className="font-display text-xs font-bold tracking-[0.18em] text-purple-400">
                                {step.number} / {step.tag}
                            </span>
                            <h3 className="mt-3 font-display text-xl font-bold text-white">{step.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}