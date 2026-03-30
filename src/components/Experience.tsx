"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin, ExternalLink } from "lucide-react";

type ExperienceItem = {
    id: string;
    role: string;
    period: string;
    location: string;
    description: string;
    skills: string[];
    href?: string;
    url?: string;
};

const experiences: ExperienceItem[] = [
    {
        id: "xische",
        role: "Senior Frontend Developer@Xische & Co",
        period: "08/2024 - 02/2026",
        location: "Remote (UAE-based)",
        description:
            "Delivered scalable features for the Montaji Plus platform used by UAE regulatory systems by collaborating closely with product, backend, and design teams. Reduced frontend development time by building a reusable component library using React, TypeScript, and Storybook. Improved application performance by restructuring global state using Redux Toolkit and RTK Query to reduce unnecessary re-renders. Conducted code reviews and mentored frontend engineers to enforce best practices and performance standards.",
        skills: ["React", "TypeScript", "Storybook", "Redux Toolkit", "RTK Query", "Performance Optimization", "Code Review"],
    },
    {
        id: "induction",
        role: "Senior Frontend Engineer@Induction Healthcare Group",
        period: "10/2023 - 08/2024",
        location: "Remote (UK-based)",
        description:
            "Built real-time video consultation features supporting 1:1 and group sessions, improving remote patient engagement across healthcare workflows. Delivered production-ready features in Agile sprints, ensuring stable releases for a platform used in live clinical environments. Focused on performance and reliability to ensure smooth patient and clinician experience.",
        skills: ["React", "TypeScript", "Real-time Video", "Agile", "Performance & Reliability"],
    },
    {
        id: "innostark",
        role: "Senior Software Engineer@Innostark Technologies",
        period: "11/2021 - 10/2023",
        location: "Lahore, Pakistan",
        description:
            "Added new features to an existing product used by millions of users. Cut development time by 30% across multiple projects by building reusable custom components, forms, and interfaces. Achieved 90%+ test coverage by implementing unit tests for all React components using Jest and React Testing Library. Built a design system in Storybook to streamline UX consistency. Revamped a legacy project to the latest React version with improved performance and scalability.",
        skills: ["React", "Jest", "React Testing Library", "Storybook", "Design Systems", "Testing & Code Quality", "Legacy Modernization"],
    },
    {
        id: "phaedra",
        role: "Software Developer@Phaedra Solutions",
        period: "11/2018 - 11/2021",
        location: "Lahore, Pakistan",
        description:
            "Built React and Vue projects from scratch with modular, scalable, easily maintainable architectures. Integrated graph libraries to show business stats and built dashboards to manage processes. Shared comprehensive documentation to enable efficient knowledge transfer. Communicated directly with clients to provide effective programming solutions. Optimized routing for seamless navigation, improving application performance by 15%.",
        skills: ["React", "Vue", "Modular Architecture", "Dashboards", "Client Communication", "Routing Optimization"],
    },
    {
        id: "global",
        role: "Junior Software Developer@Global Software Consulting",
        period: "07/2017 - 11/2018",
        location: "Lahore, Pakistan",
        description:
            "Worked with programmers to support IT business systems while ensuring software reliability, fitness for purpose, efficiency, security, safety, and maintainability. Development technologies included React Native, Node.js, and MongoDB.",
        skills: ["React Native", "Node.js", "MongoDB", "Reliability", "Security", "Maintainability"],
    },
];

export default function Experience() {
    const [openId, setOpenId] = useState<string | null>("xische");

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
                                                    {exp.href && exp.url ? (
                                                        <a
                                                            href={exp.href}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="flex items-center gap-3 text-white/80 hover:text-[var(--color-brand)] transition-colors"
                                                        >
                                                            <ExternalLink size={18} className="text-[var(--color-brand)]" />
                                                            <span>{exp.url}</span>
                                                        </a>
                                                    ) : null}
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
