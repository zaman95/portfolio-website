"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
    {
        title: "Flight Local (B2B Travel Solution)",
        category: "Web Development",
        colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
    },
    {
        title: "AI Lab Granada",
        category: "Web Development",
        colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
    },
    {
        title: "Tryotel – Cross-Platform Travel App",
        category: "Mobile App",
        colSpan: "col-span-1 md:col-span-2 lg:col-span-2",
    },
    {
        title: "Khora – Urban Thinkers",
        category: "Web Development",
        colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
    },
    {
        title: "Tapy – Download. Connect. Unlock.",
        category: "Web Development",
        colSpan: "col-span-1 md:col-span-1 lg:col-span-1",
    },
    {
        title: "Walker IP Pty Ltd",
        category: "Web Development",
        colSpan: "col-span-1 md:col-span-2 lg:col-span-2",
    },
];

export default function Work() {
    return (
        <section id="work" className="py-24 bg-[#0f0f0f]">
            <div className="max-w-[1300px] w-full mx-auto px-6 md:px-12">

                {/* Top Split Section */}
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
                    <motion.div
                        className="md:w-1/2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                            My <br /> Work
                        </h2>
                        <p className="text-[var(--color-muted)] text-lg leading-relaxed max-w-md">
                            Deployed scalable travel, event and telemedicine web and hybrid mobile apps using React SPA and PWA.<br />
                            Collaborated in 140+ projects with 50+ clients all around the world. I am also interested in data analytics and visualization.
                        </p>
                    </motion.div>

                    <motion.div
                        className="md:w-1/2 flex flex-col justify-center"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-[2px] bg-[var(--color-brand)]"></div>
                            <h4 className="text-xl font-semibold uppercase tracking-wider text-white">Featured Project</h4>
                        </div>
                        <h3 className="text-3xl font-bold mb-6">Tryotel App</h3>
                        <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-brand)] text-black font-semibold rounded-full hover:bg-white transition-colors w-fit group">
                            View Project
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            className={`group relative overflow-hidden rounded-xl bg-[#17161a] border border-white/5 aspect-[4/3] cursor-pointer ${project.colSpan}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                        >
                            {/* Image Placeholder with Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent transition-transform duration-700 group-hover:scale-105" />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <span className="text-[var(--color-brand)] text-sm font-semibold tracking-wider uppercase">
                                    {project.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
