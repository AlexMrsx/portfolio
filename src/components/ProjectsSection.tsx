"use client"

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {Project, ProjectType} from "@/type/Project";
import {projectsData} from "@/data/projects-data";

const TYPE_FILTERS: readonly ("Tous" | ProjectType)[] = ["Tous", "Projet perso", "SAE", "TP"];

export function ProjectsSection() {
    const [activeSearch, setActiveSearch] = useState("");
    const [activeType, setActiveType] = useState<(typeof TYPE_FILTERS)[number]>("Tous");

    const filteredProjects = useMemo(() => {
        const query = activeSearch.trim().toLowerCase();

        return projectsData.filter((project) => {
            const matchesType = activeType === "Tous" || project.type === activeType;
            if (!matchesType) return false;
            if (!query) return true;

            return (
                project.title.toLowerCase().includes(query) ||
                project.description.toLowerCase().includes(query) ||
                project.tags.some((tag) => tag.toLowerCase().includes(query))
            );
        });
    }, [activeSearch, activeType]);

    return (
        <section className="w-full max-w-6xl font-sans">
            <header className="mb-6 flex flex-col gap-2 text-center sm:mb-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">
                    Réalisations
                </p>
                <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Projets
                </h2>
                <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
                    Expérimentations, SAÉ et projets perso — du petit outil utile aux apps d&apos;équipe.
                </p>
            </header>

            <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                    <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    <Input
                        value={activeSearch}
                        onChange={(event) => setActiveSearch(event.target.value)}
                        className="h-10 rounded-full border-white/15 bg-white/5 pl-10 text-sm text-white placeholder:text-white/40 focus-visible:border-teal-300/50 focus-visible:ring-teal-300/20"
                        type="search"
                        placeholder="Rechercher un projet ou une techno…"
                        aria-label="Rechercher un projet ou une techno"
                    />
                </div>

                <p className="text-sm text-white/55">
                    {filteredProjects.length} projet{filteredProjects.length > 1 ? "s" : ""}
                    {activeSearch.trim() || activeType !== "Tous" ? " trouvé" + (filteredProjects.length > 1 ? "s" : "") : ""}
                </p>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
                {TYPE_FILTERS.map((type) => (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setActiveType(type)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                            activeType === type
                                ? "border-teal-300/50 bg-teal-300/15 text-teal-200"
                                : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                        }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                {filteredProjects.map((project, index) => (
                    <ProjectRow
                        key={project.title}
                        project={project}
                        isLast={index === filteredProjects.length - 1}
                    />
                ))}

                {filteredProjects.length === 0 && (
                    <div className="px-5 py-10 text-center text-sm text-white/55">
                        Aucun projet ne correspond. Essayez un autre titre ou une autre techno.
                    </div>
                )}
            </div>
        </section>
    );
}

function ProjectRow({ project, isLast }: { project: Project; isLast: boolean }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <button
                    type="button"
                    className={`group grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-3 py-3 text-left transition hover:bg-white/[0.04] sm:gap-4 sm:px-4 sm:py-3.5 ${
                        !isLast ? "border-b border-white/8" : ""
                    }`}
                >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#152331] sm:h-14 sm:w-14">
                        {project.image ? (
                            <Image
                                src={project.image}
                                alt=""
                                fill
                                sizes="56px"
                                className="object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center">
                                <Code aria-hidden="true" className="h-5 w-5 text-teal-300/50" />
                            </div>
                        )}
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                                {project.title}
                            </h3>
                            <span className="rounded-full border border-teal-300/25 bg-teal-400/10 px-2 py-0.5 text-[10px] font-medium text-teal-200">
                                {project.type}
                            </span>
                            <span className="hidden text-xs text-white/45 sm:inline">
                                · {project.equipe}
                            </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-white/55 sm:text-sm">
                            {project.description}
                        </p>
                        <div className="mt-1.5 hidden flex-wrap gap-1.5 sm:flex">
                            {project.tags.slice(0, 4).map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/65"
                                >
                                    {tag}
                                </span>
                            ))}
                            {project.tags.length > 4 && (
                                <span className="self-center text-[10px] text-white/40">
                                    +{project.tags.length - 4}
                                </span>
                            )}
                        </div>
                    </div>

                    <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300"
                    />
                </button>
            </DialogTrigger>

            <ProjectDialogContent project={project} />
        </Dialog>
    );
}

function ProjectDialogContent({ project }: { project: Project }) {
    return (
        <DialogContent className="max-h-[90vh]  overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1219] via-[#10202d] to-[#152b38] text-white sm:max-w-2xl">
            <DialogHeader className="space-y-3">
                <DialogTitle className="text-2xl font-bold text-white">{project.title}</DialogTitle>
                <DialogDescription className="flex flex-col gap-1 text-left text-sm text-slate-300">
                    <span>
                        Type : <span className="text-teal-300">{project.type}</span>
                    </span>
                    <span>
                        Équipe : <span className="text-teal-300">{project.equipe}</span>
                    </span>
                </DialogDescription>
            </DialogHeader>

            <div className="space-y-5">
                {project.image && (
                    <div className="relative h-52 overflow-hidden rounded-xl border border-white/10 sm:h-64">
                        <Image src={project.image} alt={project.title} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                )}

                <div>
                    <h4 className="mb-2 text-base font-semibold text-white">En bref</h4>
                    <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
                </div>

                <div>
                    <h4 className="mb-2 text-base font-semibold text-white">Détails</h4>
                    <p className="text-sm leading-relaxed text-slate-300">{project.long}</p>
                </div>

                {project.softskill && (
                    <div className="rounded-xl border border-teal-300/20 bg-teal-400/5 px-4 py-3">
                        <h4 className="mb-1.5 text-sm font-semibold text-teal-200">Soft skills</h4>
                        <p className="text-sm leading-relaxed text-slate-300">{project.softskill}</p>
                    </div>
                )}

                <div>
                    <h4 className="mb-2 text-base font-semibold text-white">Stack technique</h4>
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-teal-400/40 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-200"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="pt-1 flex gap-2">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-teal-300/40 bg-teal-300/15 px-4 py-2 text-sm font-medium text-teal-100 transition hover:bg-teal-300/25"
                    >
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        Voir le github
                    </a>
                    {project.lien &&
                        (
                            <a
                                href={project.lien}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-teal-300/40 bg-teal-300/15 px-4 py-2 text-sm font-medium text-teal-100 transition hover:bg-teal-300/25"
                            >
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                Voir le site
                            </a>
                        )}

                </div>
            </div>

            <DialogClose asChild>
                <Button variant="secondary" className="mt-2 w-full sm:w-auto">
                    Fermer
                </Button>
            </DialogClose>
        </DialogContent>
    );
}
