import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function FooterSection() {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8">
            <div className="w-full max-w-2xl space-y-3 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">Contact</p>
                <h2 className="bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-4xl font-semibold text-transparent sm:text-5xl">
                    On collabore ?
                </h2>
                <p className="mx-auto text-base text-white/70 sm:text-lg">
                    Ouvert aux opportunités et aux projets intéressants.
                    N&apos;hésitez pas à me écrire pour en discuter.
                </p>
                <a
                    href="/cvnew.pdf"
                    download="cv-alex-marescaux"
                    className="mt-2 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/15"
                >
                    Télécharger mon CV
                </a>
            </div>

            <div className="flex w-full flex-col items-center gap-5">
                <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                    <ContactButton
                        icon={Mail}
                        label="Email"
                        href="mailto:alex.marescaux62@gmail.com"
                        color="hover:text-teal-300 hover:border-teal-300"
                    />
                    <ContactButton
                        icon={FaGithub}
                        label="GitHub"
                        href="https://github.com/AlexMrsx"
                        color="hover:text-gray-200 hover:border-gray-300"
                    />
                    <ContactButton
                        icon={FaLinkedin}
                        label="LinkedIn"
                        href="https://www.linkedin.com/in/alex-marescaux-1a6594226/"
                        color="hover:text-blue-400 hover:border-blue-400"
                    />
                    <ContactButton
                        icon={Phone}
                        label="Téléphone"
                        href="tel:+33681519928"
                        color="hover:text-teal-200 hover:border-teal-200"
                    />
                </div>

                <p className="text-center text-sm text-white/45">
                    © 2026 Alex Marescaux — Portfolio
                </p>
            </div>
        </div>
    );
}

function ContactButton({ icon: Icon, label, href, color }: {
    icon: React.ComponentType<{className?: string}>,
    label: string,
    href: string,
    color: string
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 ${color}`}
        >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="text-sm font-medium">{label}</span>
        </a>
    );
}
