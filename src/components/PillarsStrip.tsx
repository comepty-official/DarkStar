import { motion } from 'framer-motion';
import { PILLARS } from '../data/darkstarData';

export default function PillarsStrip() {
    return (
        <section className="border-y border-white/10 bg-[#0A0A0F]/80">
            <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
                {PILLARS.map((pillar, idx) => (
                    <motion.div
                        key={pillar.title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        className="flex flex-col items-start py-7 md:items-center md:px-6 md:text-center"
                    >
                        <span className="font-display text-xs font-bold tracking-[0.2em] text-purple-400">
                            {pillar.title}
                        </span>
                        <p className="mt-1.5 text-sm font-medium text-gray-200">{pillar.subtitle}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}