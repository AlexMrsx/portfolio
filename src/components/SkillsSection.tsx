'use client'

import {useEffect, useState} from "react";
import { Button } from "@/components/ui/button"
import {Code, Database, FrameIcon, GalleryVerticalEnd, Library, Monitor, Play, Wrench} from "lucide-react";
import Image from "next/image";
import {useIsMobile} from "@/components/hook/useIsMobile";
import {ScrollArea, ScrollBar} from "@/components/ui/scroll-area"
import * as React from "react";

type Skill = {
    name: string,
    image: string,
    Skilltype: string,
}

const FILTER_LABELS: Record<string, string> = {
    All: "Tous",
    language: "Langages",
    runtime: "Runtime",
    database: "Bases de données",
    software: "Logiciels",
    library: "Librairies",
    framework: "Frameworks",
    devOps: "DevOps",
}

export function SkillsSection(){
    const isMobile = useIsMobile()
    const [skillsTAB, setSkillsTab] = useState<Skill[]>([])
    const[activeFilter, setActiveFilter] = useState<string>("All")

    const filteredSkills = skillsTAB.filter(skill=>{
        if(activeFilter === "All")return true
        return skill.Skilltype === activeFilter
    })

    const filters = [
        { label: 'All', icon: <GalleryVerticalEnd className="h-4 w-4" /> },
        { label: 'language', icon: <Code className="h-4 w-4" /> },
        { label: 'runtime', icon: <Play className="h-4 w-4" /> },
        { label: 'database', icon: <Database className="h-4 w-4" /> },
        { label: 'software', icon: <Monitor className="h-4 w-4" /> },
        { label: 'library', icon: <Library className="h-4 w-4" /> },
        { label: 'framework', icon: <FrameIcon className="h-4 w-4" /> },
        { label: 'devOps', icon: <Wrench className="h-4 w-4" /> },
    ]

    useEffect(() => {
        fetch("/json/skills.json")
            .then(res => res.json())
            .then((data: Skill[]) => setSkillsTab(data))
    }, [])

    function getFilterButton() {
        return filters.map(filter => (
            <Button
                key={filter.label}
                variant="skillFilterButton"
                size="sm"
                className={`text-sm ${activeFilter === filter.label ? "bg-teal-300/20 text-teal-200" : ""}`}
                onClick={() => setActiveFilter(filter.label)}
            >
                {filter.icon} {FILTER_LABELS[filter.label] ?? filter.label}
            </Button>
        ));
    }

    return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">Stack</p>
            <h2 className="text-4xl font-semibold sm:text-5xl">Compétences</h2>
            <p className="text-sm text-white/65 sm:text-base">
                Outils et technologies que j&apos;utilise au quotidien.
            </p>
            <div className="mx-auto mt-2 flex max-w-full flex-wrap justify-center gap-2">
                {!isMobile && getFilterButton()}
                {isMobile && (
                    <select
                        value={activeFilter}
                        onChange={(e) => setActiveFilter(e.target.value)}
                        className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white"
                        aria-label="Filtrer les compétences"
                    >
                        {filters.map((filter) => (
                            <option key={filter.label} value={filter.label} className="bg-[#152331]">
                                {FILTER_LABELS[filter.label] ?? filter.label}
                            </option>
                        ))}
                    </select>
                )}
            </div>
        </div>

        {isMobile ? (
            <ScrollArea className="h-[50vh] rounded-2xl border border-white/15 m-0">
                <div className="grid grid-cols-2 gap-3 p-4">
                    {filteredSkills.map((item) => (
                        <SkillCard key={item.name} skill={item} />
                    ))}
                </div>
                <ScrollBar />
            </ScrollArea>
        ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
                {filteredSkills.map((item) => (
                    <SkillCard key={item.name} skill={item} />
                ))}
            </div>
        )}
    </div>
    )
}

function SkillCard({ skill }: { skill: Skill}){
    return (
        <div className="flex h-28 w-full flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-center text-white transition duration-200 hover:border-teal-300/40 hover:bg-white/10">
            <Image width={36} height={36} src={skill.image} alt={`Logo ${skill.name}`} className="object-contain" />
            <span className="line-clamp-2 text-xs font-medium">{skill.name}</span>
        </div>
    )
}
