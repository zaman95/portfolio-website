"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, MonitorPlay } from "lucide-react";

const expertiseData = [
    {
        title: "Software",
        subtitle: "Development",
        colorClass: "after:bg-gradient-magenta",
        icon: <Code2 size={42} strokeWidth={1} />,
        description: "Experienced in both functional and OOP: Dart, Python, Java, JavaScript, TypeScript.",
    },
    {
        title: "Frontend Dev",
        subtitle: "React, NextJS",
        colorClass: "after:bg-gradient-blue",
        icon: <MonitorPlay size={42} strokeWidth={1} />,
        description: "Passionate about UI/UX. Over 5 years of development experience in HTML, CSS, JS, React and NextJS frameworks.",
    },
    {
        title: "Flutter Dev",
        subtitle: "Android, iOS",
        colorClass: "after:bg-gradient-yellow",
        icon: <Smartphone size={42} strokeWidth={1} />,
        description: "Skilled in developing hybrid mobile apps and cross-platform solutions using the Flutter framework.",
    },
];

export default function Expertise() {
    return (
        <section id="expertise" className="py-24 bg-[#0f0f0f]">
            <div className="max-w-[1300px] w-full mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">
                        My <br /> Expertise
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
                    {expertiseData.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="flex flex-col gap-6"
                        >
                            <div className="flex items-start gap-4">
                                <div className="mt-1 text-white">{item.icon}</div>
                                <h3 className="text-2xl font-semibold leading-snug">
                                    <span
                                        className={`relative z-10 inline-block after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-[104%] after:-ml-[2%] after:h-[6px] ${item.colorClass} after:-z-10`}
                                    >
                                        {item.title}
                                    </span>
                                    <br />
                                    {item.subtitle}
                                </h3>
                            </div>
                            <p className="text-[var(--color-muted)] text-lg leading-relaxed max-w-sm">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
