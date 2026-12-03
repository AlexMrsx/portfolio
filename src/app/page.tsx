"use client"

import {HeroSection} from "@/components/HeroSection";
import {Section} from "@/components/SectionPage";
import {AboutMeSection} from "@/components/AboutMeSection";
import {SkillsSection} from "@/components/SkillsSection";
import {ProjectsSection} from "@/components/ProjectsSection";
import {CareerSection} from "@/components/CareerSection";
import {FooterSection} from "@/components/FooterSection";
import {BackgroundBeamsWithCollision} from "@/components/ui/background-beams-with-collision";

export default function Home() {
  return (
    <>
      <Section id="hero" className="min-h-[85vh] border-0 py-0 sm:py-0">
        <BackgroundBeamsWithCollision>
          <HeroSection/>
        </BackgroundBeamsWithCollision>
      </Section>

      <Section id="aboutme" className="border-0">
        <AboutMeSection/>
      </Section>

      <Section id="skills" className="border-0">
        <SkillsSection/>
      </Section>

      <Section id="projects" className="border-0">
        <ProjectsSection/>
      </Section>

      <Section id="career" className="border-0">
        <CareerSection/>
      </Section>

      <Section id="footer" className="border-0 pb-10 sm:pb-12">
        <FooterSection/>
      </Section>
    </>
  );
}
