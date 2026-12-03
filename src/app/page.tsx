"use client"

import {HeroSection} from "@/components/HeroSection";
import {Section} from "@/components/SectionPage";
import {AboutMeSection} from "@/components/AboutMeSection";
import {SkillsSection} from "@/components/SkillsSection";
import {ProjectsSection} from "@/components/ProjectsSection";
import {CareerSection} from "@/components/CareerSection";
import {FooterSection} from "@/components/FooterSection";
import {BackgroundRippleEffect} from "@/components/ui/background-ripple-effect";
import BackgroundLinesDemo from "@/components/background-lines-demo";
import {BackgroundLines} from "@/components/ui/background-lines";
import {WavyBackground} from "@/components/ui/wavy-background";
import {BackgroundBeamsWithCollision} from "@/components/ui/background-beams-with-collision";

export default function Home() {
  return (
    <>

        <Section id="hero" className="min-h-[85vh] border-t-0 py-0 sm:py-0">
          <BackgroundBeamsWithCollision>

          <HeroSection/>
          </BackgroundBeamsWithCollision>
      </Section>



      <Section id="aboutme">
        <AboutMeSection/>
      </Section>

      <Section id="skills">
        <SkillsSection/>
      </Section>

      <Section id="projects">
        <ProjectsSection/>
      </Section>

      <Section id="career">
        <CareerSection/>
      </Section>

      <Section id="footer" className="pb-10 sm:pb-12">
        <FooterSection/>
      </Section>
    </>
  );
}
