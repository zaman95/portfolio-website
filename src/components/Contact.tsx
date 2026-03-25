"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

function GithubIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
    );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    );
}

function TwitterIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
    );
}

export default function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#17161a] border-t border-white/5 relative overflow-hidden">
            {/* Background flare */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-[var(--color-brand)] to-transparent opacity-50" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--color-brand)] opacity-5 blur-[150px] pointer-events-none" />

            <div className="max-w-[800px] w-full mx-auto px-6 md:px-12 text-center flex flex-col items-center z-10 relative">
                <motion.p
                    className="text-[var(--color-brand)] font-mono tracking-wider uppercase text-sm mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    What's Next?
                </motion.p>

                <motion.h2
                    className="text-4xl md:text-6xl font-bold tracking-tighter mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    Available for select <br /> freelance opportunities.
                </motion.h2>

                <motion.p
                    className="text-[#838998] text-lg md:text-xl leading-relaxed mb-12 max-w-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    Have an exciting project you need help with? Send me an email or connect with me via social media. Let's build something great together.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center gap-6"
                >
                    <a
                        href="#"
                        className="px-8 py-4 bg-[var(--color-brand)] text-black font-semibold rounded-full hover:bg-white transition-all transform hover:-translate-y-1 flex items-center gap-2"
                    >
                        <Mail size={20} />
                        Say Hello
                    </a>

                    <div className="flex items-center gap-4">
                        <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-[var(--color-brand)] hover:border-[var(--color-brand)] transition-all">
                            <GithubIcon size={20} />
                        </a>
                        <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-[var(--color-brand)] hover:border-[var(--color-brand)] transition-all">
                            <LinkedinIcon size={20} />
                        </a>
                        <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-[var(--color-brand)] hover:border-[var(--color-brand)] transition-all">
                            <TwitterIcon size={20} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
