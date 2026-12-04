export type ProjectType = "Projet perso" | "SAE" | "TP";

export type Project = {
    title: string;
    description: string;
    long: string;
    tags: string[];
    github: string;
    image: string;
    type: ProjectType;
    equipe: string;
    lien?: string;
    softskill: string;
};
