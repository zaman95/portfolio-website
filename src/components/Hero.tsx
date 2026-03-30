"use client";

import { motion } from "framer-motion";
import TechStackCarousel from "./TechStackCarousel";

export default function Hero() {
    const scrollToExpertise = () => {
        document.getElementById("expertise")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero-section"
            className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden"
        >
            <div className="max-w-[1300px] w-full mx-auto px-6 md:px-12 text-center flex flex-col items-center z-10">
                {/* Main Title */}
                <motion.h1
                    className="text-6xl md:text-8xl lg:text-[100px] font-bold tracking-tighter mb-4 relative z-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Zaman Iqbal
                    {/* Animated Blob/Circle */}
                    <motion.div
                        className="absolute -right-6 md:-right-12 -top-2 md:-top-6 w-12 h-12 md:w-20 md:h-20 rounded-full bg-[var(--color-brand)] opacity-80 mix-blend-screen -z-10"
                        animate={{
                            y: [0, -15, 0],
                            scale: [1, 1.05, 1],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.h1>

                {/* Subtitle */}
                <motion.h4
                    className="text-xl md:text-3xl font-medium text-white/90 mb-20 max-w-2xl text-balance"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Senior Software Engineer | Frontend Systems & Scalable Apps.
                </motion.h4>

                {/* Featured In */}
                <motion.div
                    className="w-full max-w-5xl mx-auto mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#838998] mb-8">
                        What I Use to Build Stuff
                    </p>
                    <TechStackCarousel />
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                onClick={scrollToExpertise}
            >
                <span className="w-[1px] h-16 bg-white/20 relative block overflow-hidden rounded-full">
                    <motion.span
                        className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-brand)]"
                        animate={{ y: ["-100%", "200%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                </span>
            </motion.div>
        </section>
    );
}
