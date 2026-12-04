'use client'

import Link from "next/link";
import {Briefcase, Folder, Hammer} from "lucide-react";

export function Navbar() {
    const navItems = [
        { label: "Compétences", icon: <Hammer className="h-4 w-4" />, href: "#skills" },
        { label: "Projets", icon: <Folder className="h-4 w-4" />, href: "#projects" },
        { label: "Parcours", icon: <Briefcase className="h-4 w-4" />, href: "#career" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center px-4 text-white sm:px-6">
            <Link href="#hero" className="font-semibold text-2xl tracking-tight transition-transform hover:scale-105">
                <span className="bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent">A</span>M.
            </Link>

            <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
                {navItems.map((item) => (
                    <NavButton key={item.label} href={item.href}>
                        {item.icon}
                        {item.label}
                    </NavButton>
                ))}
            </div>

            <div className="ml-auto">
                <a target="_blank" href="https://www.visualexdev.fr">
                    <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm backdrop-blur-sm transition-all duration-300 hover:border-teal-300/50 hover:bg-teal-400/15 hover:text-teal-300">
                        Mon entreprise
                    </button>
                </a>
            </div>
        </nav>
    )
}

function NavButton({ children, href }: { children: React.ReactNode, href: string }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-2 border-b border-transparent text-sm text-white/80 transition-all duration-300 hover:border-teal-300 hover:text-white"
        >
            {children}
        </Link>
    )
}
