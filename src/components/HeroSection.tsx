'use client'

import {ReactNode} from "react";
import {CircleUser} from "lucide-react";
import {WordRotate} from "@/components/ui/word-rotate";
import {BackgroundRippleEffect} from "@/components/ui/background-ripple-effect";

function BadgeHero(props: { children: ReactNode }) {
    return (
        <span className="flex flex-row items-center gap-2 rounded-full border border-teal-300/70 bg-teal-400/15 px-4 py-1.5 text-sm font-light text-white backdrop-blur-sm sm:text-base">
            {props.children}
        </span>
    )
}

export function HeroSection() {
    return (
        <div className="mx-auto flex min-h-[85vh] w-full max-w-5xl flex-col items-center justify-center px-4 pt-16 text-center">

            <div className="flex w-full flex-col items-center gap-5 leading-none">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal-300">
                    Portfolio · Développeur fullstack
                </p>

                <div className="font-semibold">
                    <h1 className="text-5xl sm:text-7xl lg:text-8xl">Bonjour, je suis</h1>
                    <WordRotate
                        className="bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-4xl text-transparent sm:text-7xl lg:text-8xl"
                        words={["Alex", "développeur", "entrepreneur"]}
                    />
                </div>

                <p className="max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg">
                    Étudiant en BUT Informatique, je conçois des applications web utiles,
                    propres et maintenables — du front au back.
                </p>

                <BadgeHero>
                    <CircleUser className="h-4 w-4" />
                    Développeur en alternance
                </BadgeHero>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="#projects"
                        className="rounded-full bg-teal-300 px-5 py-2.5 text-sm font-medium text-[#0a1219] transition hover:bg-teal-200"
                    >
                        Voir mes projets
                    </a>
                    <a
                        href="#footer"
                        className="rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                    >
                        Me contacter
                    </a>
                </div>
            </div>
        </div>
    )
}
