"use client"

import * as React from "react";
import {BriefcaseBusiness, GraduationCap, MapPin} from "lucide-react";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {useIsMobile} from "@/components/hook/useIsMobile";

type TimelineItem = {
    date: string;
    title: string;
    location: string;
    description: string;
    icon: React.ComponentType<{className?: string}>;
    isActive?: boolean;
}

type CareerColumnProps = {
    title: string;
    items: TimelineItem[];
}

const schoolItems: TimelineItem[] = [
    {
        date: "Septembre 2027 — 2030",
        title: "Ecole d'ingenieur ? ",
        location: "IUT — Villeneuve d'Ascq",
        description: "Souhait de poursuivre mes etudes ",
        icon: GraduationCap,
    },
    {
        date: "Septembre 2024 — Aujourd'hui",
        title: "BUT Informatique",
        location: "IUT — Villeneuve d'Ascq",
        description: "Actuellement en 2ᵉ année",
        icon: GraduationCap,
        isActive: true
    },
    {
        date: "Septembre 2021 — Juillet 2024",
        title: "Baccalauréat général",
        location: "Lycée Saint Dominique",
        description: "Mention Bien",
        icon: GraduationCap
    },
    {
        date: "Certifications",
        title: "BAFA — Animation",
        location: "Beuvry",
        description: "Encadrement de jeunes et animation de groupes",
        icon: GraduationCap
    }
];

const proItems: TimelineItem[] = [
    {
        date: "Juillet 2026 — Aujourd'hui (en cours)",
        title: "Développeur Alternant — Tabuleo",
        location: "Haubourdin",
        description: "JS, HTML, CSS, React, NextJs, Node.js…",
        icon: BriefcaseBusiness,
        isActive: true
    },
    {
        date: "Avril 2026 — Juin 2026",
        title: "Développeur stagiaire — Tabuleo",
        location: "Haubourdin",
        description: "JS, HTML, CSS, React, NextJs, Node.js…",
        icon: BriefcaseBusiness,
    },
    {
        date: "Février 2025 — Aujourd'hui",
        title: "Freelance — Micro-entrepreneur",
        location: "Télétravail",
        description: "Graphisme pour créateurs de contenu / Développement de sites internet simple. Gestion client, facturation et création visuelle.",
        icon: BriefcaseBusiness,
        isActive: true
    },
    {
        date: "Étés 2024 — 2025",
        title: "Animateur en centre aéré",
        location: "Beuvry",
        description: "Encadrement de jeunes et organisation d'activités.",
        icon: BriefcaseBusiness
    },
    {
        date: "Bénévolat",
        title: "Bénévole — Emmaüs & aide à la personne",
        location: "Secteur local",
        description: "Jardinage, entretien et soutien logistique.",
        icon: BriefcaseBusiness
    }
];

export function CareerSection() {
    const isMobile = useIsMobile();
    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8">
            <div className="flex flex-col gap-2 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">Timeline</p>
                <h2 className="text-4xl font-semibold text-white sm:text-5xl">
                    Parcours
                </h2>
                <p className="text-sm text-white/65 sm:text-base">
                    Formation et expériences professionnelles
                </p>
            </div>

            {isMobile ? (
                <Accordion type="single" collapsible defaultValue="school" className="w-full max-w-lg">
                    <AccordionItem value="school">
                        <AccordionTrigger>Parcours scolaire</AccordionTrigger>
                        <AccordionContent>
                            <CareerColumn title="Parcours scolaire" items={schoolItems} />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="pro">
                        <AccordionTrigger>Parcours professionnel</AccordionTrigger>
                        <AccordionContent>
                            <CareerColumn title="Parcours professionnel" items={proItems} />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            ) : (
                <div className="grid w-full grid-cols-2 gap-10 lg:gap-16">
                    <CareerColumn title="Parcours scolaire" items={schoolItems} />
                    <CareerColumn title="Parcours professionnel" items={proItems} />
                </div>
            )}
        </div>
    )
}

function CareerColumn({ title, items }: CareerColumnProps) {
    const isMobile = useIsMobile();
    return (
        <div className="flex flex-col gap-5">
            {!isMobile && (
                <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <hr className="mt-2 border-white/10" />
                </div>
            )}

            <div className="flex flex-col gap-4">
                {items.map((item, index) => (
                    <TimelineItem key={index} {...item} />
                ))}
            </div>
        </div>
    )
}

function TimelineItem({ date, title, location, description, icon: Icon, isActive }: TimelineItem) {
    return (
        <div className="relative flex flex-col gap-1.5 border-l-2 border-l-teal-300/70 pl-4 hover:border-l-teal-300">
            <div className="absolute -left-[5px] h-2.5 w-2.5 rounded-full bg-teal-300"></div>
            {isActive && (
                <span className="absolute -left-[7px] h-3.5 w-3.5 animate-ping rounded-full bg-teal-300/70"></span>
            )}

            <span className="w-fit rounded-full border border-teal-300/25 bg-teal-400/5 px-2.5 py-0.5 text-xs text-teal-300/90">
                {date}
            </span>
            <h3 className="flex items-center gap-2 text-base font-semibold">
                <Icon className="h-4 w-4 text-teal-300" />
                {title}
            </h3>
            <p className="flex items-center gap-2 text-sm text-white/70">
                <MapPin className="h-3.5 w-3.5" />
                {location}
            </p>
            <p className="text-sm text-white/65">{description}</p>
        </div>
    )
}
