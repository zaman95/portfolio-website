"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin, ExternalLink } from "lucide-react";

const experiences = [
    {
        id: "saimon",
        role: "Senior Lead Software Engineer @ Saimon Global Ltd",
        period: "2019 - 2024",
        location: "Dhaka, Bangladesh",
        url: "saimonglobal.com",
        href: "https://saimonglobal.com",
        description: "Led a frontend team to design and develop robust B2C and B2B Travel Tech solutions, utilizing React/Next.js for web applications and Flutter SDK for cross-platform mobile apps, with a focus on responsive design, scalability, and enhanced user experience.",
        skills: ["JS", "TS", "Dart", "React", "NextJS", "Flutter"]
    },
    {
        id: "influence",
        role: "Web Developer @ influenceTHIS Canada",
        period: "2018 - 2019",
        location: "Remote (Toronto, Canada)",
        url: "influencethis.ca",
        href: "https://www.influencethis.ca/",
        description: "Developed the UI and UX eco-system for a conference event platform using modular component structures with JS, SCSS, Gulp on Node.",
        skills: ["JS", "GULP", "SCSS", "Nodejs"]
    },
    {
        id: "upwork",
        role: "Top Rated Web Developer @ Upwork Inc.",
        period: "2017 - Present",
        location: "Remote",
        url: "upwork.com",
        href: "#",
        description: "Top-Rated developer on Upwork specializing in Front-end (React, WordPress) technologies with a 100% job success rate and client satisfaction rating (based on 150+ Jobs, 2500+ hours).",
        skills: ["Javascript", "PHP", "HTML", "CSS", "Figma"]
    }
];

export default function Experience() {
    const [openId, setOpenId] = useState<string | null>("saimon");

    return (
        <section id="experience" className="py-24 bg-[#0f0f0f]">
            <div className="max-w-[900px] w-full mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Professional<br /> Experience
                    </h2>
                </motion.div>

                <div className="flex flex-col gap-4">
                    {experiences.map((exp, i) => {
                        const isOpen = openId === exp.id;

                        return (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="border border-white/10 rounded-2xl overflow-hidden bg-[#131313]"
                            >
                                <button
                                    onClick={() => setOpenId(isOpen ? null : exp.id)}
                                    className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-white/5 transition-colors"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                                        <h3 className="text-xl md:text-2xl font-semibold text-white">
                                            {exp.role.split("@")[0]}
                                            <span className="text-[var(--color-brand)]">@{exp.role.split("@")[1]}</span>
                                        </h3>
                                        <span className="text-[var(--color-muted)] font-mono text-sm md:ml-4">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 ml-4 group-hover:border-white transition-colors"
                                    >
                                        <ChevronDown size={20} className="text-[var(--color-brand)]" />
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="p-6 md:p-8 pt-0 flex flex-col md:flex-row gap-8">
                                                <div className="md:w-1/3 flex flex-col gap-4">
                                                    <div className="flex items-center gap-3 text-white/80">
                                                        <MapPin size={18} className="text-[var(--color-brand)]" />
                                                        <span>{exp.location}</span>
                                                    </div>
                                                    <a href={exp.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/80 hover:text-[var(--color-brand)] transition-colors">
                                                        <ExternalLink size={18} className="text-[var(--color-brand)]" />
                                                        <span>{exp.url}</span>
                                                    </a>
                                                </div>
                                                <div className="md:w-2/3 flex flex-col gap-6">
                                                    <p className="text-[var(--color-muted)] leading-relaxed text-lg">
                                                        {exp.description}
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {exp.skills.map((skill) => (
                                                            <span key={skill} className="px-4 py-2 rounded-full border border-white/10 text-sm font-mono text-white/90 bg-white/5">
                                                                {skill}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
