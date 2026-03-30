"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "// home", href: "#hero-section" },
    { name: "// expertise", href: "#expertise" },
    { name: "// work", href: "#work" },
    { name: "// experience", href: "#experience" },
    { name: "// contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-[#1a1a1a]/80 backdrop-blur-[20px] py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="max-w-[1300px] w-full mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <span className="font-bold text-2xl tracking-tighter">
                        Zaman Iqbal
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="font-mono text-[1.1rem] tracking-[-1px] text-white/90 hover:text-[var(--color-brand)] transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white hover:text-[var(--color-brand)] transition-colors flex items-center justify-center w-10 h-10 border border-white/20 rounded-full"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div
                className={cn(
                    "md:hidden absolute top-full left-0 right-0 bg-[#0f0f0f] border-t border-white/10 overflow-hidden transition-all duration-300",
                    isMenuOpen ? "max-h-[400px]" : "max-h-0"
                )}
            >
                <nav className="flex flex-col px-6 py-4 gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="font-mono text-lg hover:text-[var(--color-brand)] transition-colors py-2 border-b border-white/5 last:border-0"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
