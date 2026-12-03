"use client"

import Image from "next/image";
import {
    Bike,
    Car,
    ChartNoAxesColumn,
    GraduationCap,
    Languages,
    Search,
    Shield
} from "lucide-react";
import * as React from "react";
import {useIsMobile} from "@/components/hook/useIsMobile";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogTrigger
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";

export function AboutMeSection() {
    const isMobile = useIsMobile();

    function getAdjective() {
        return (
            <div className="flex flex-wrap gap-2">
                <AdjectiveBadge title="Sérieux & rigoureux" icon={GraduationCap}/>
                <AdjectiveBadge title="Curieux & autodidacte" icon={Search}/>
                <AdjectiveBadge title="Esprit d'équipe" icon={Shield}/>
                <AdjectiveBadge title="Ambitieux" icon={ChartNoAxesColumn}/>
            </div>
        );
    }

    function getItems() {
        return (
            <div className="flex flex-wrap gap-2">
                <ItemsBadge title="Anglais B1" icon={Languages}/>
                <ItemsBadge title="Permis B" icon={Car}/>
                <ItemsBadge title="Vélo / Scooter" icon={Bike}/>
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-14">
            <div className="flex w-full flex-col gap-4 text-left lg:w-1/2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">À propos</p>
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Qui je suis</h2>

                {isMobile ? (
                    <div className="flex gap-3">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="secondary">Qui suis-je ?</Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[90vh] overflow-y-auto border border-white/10 bg-gradient-to-br from-[#0a1219] via-[#0d1e2c] to-[#152331] sm:max-w-2xl">
                                {getAdjective()}
                                <DialogClose asChild>
                                    <Button variant="secondary">Fermer</Button>
                                </DialogClose>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="secondary">Et aussi</Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[90vh] overflow-y-auto border border-white/10 bg-gradient-to-br from-[#0a1219] via-[#0d1e2c] to-[#152331] sm:max-w-2xl">
                                {getItems()}
                                <DialogClose asChild>
                                    <Button variant="secondary">Fermer</Button>
                                </DialogClose>
                            </DialogContent>
                        </Dialog>
                    </div>
                ) : (
                    <>
                        {getAdjective()}
                        {getItems()}
                    </>
                )}

                <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                    Étudiant en informatique, je me forme au développement fullstack.
                    J&apos;aime construire des applications web utiles et bien conçues —
                    et surtout comprendre comment elles fonctionnent en profondeur.
                </p>
                <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                    J&apos;ai mené plusieurs projets et un stage avec Java, React, Next.js et PostgreSQL.
                    Je vise un code propre, une amélioration continue, et des réalisations dont je suis fier.
                </p>
            </div>

            <div className="relative flex w-full items-center justify-center lg:w-1/2">
                <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-teal-300/30 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                    <Image
                        src="/profil.png"
                        alt="Portrait d'Alex Marescaux"
                        fill
                        className="object-cover object-center"
                    />
                </div>
            </div>
        </div>
    )
}

type AdjectiveBadgeProps = {
    title: string;
    icon: React.ComponentType<{className?: string}>;
}

function AdjectiveBadge({ title, icon: Icon }: AdjectiveBadgeProps) {
    return (
        <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white shadow-sm">
            <Icon className="h-4 w-4 text-teal-300" />
            {title}
        </span>
    )
}

function ItemsBadge({ title, icon: Icon }: AdjectiveBadgeProps) {
    return (
        <span className="flex items-center gap-2 rounded-full border border-white/15 bg-[#152331] px-3 py-1 text-sm text-white/90 shadow-sm">
            <Icon className="h-4 w-4 text-teal-300/80" />
            {title}
        </span>
    )
}
