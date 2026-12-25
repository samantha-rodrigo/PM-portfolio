import type { Metadata } from "next";
import { HOME_TITLE, pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import ScrollReveal from "@/components/home/ScrollReveal";
import Hero from "@/components/home/Hero";
import WorkSection from "@/components/home/WorkSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import AboutSection from "@/components/home/AboutSection";
import ResumeSection from "@/components/home/ResumeSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = pageMetadata({ title: HOME_TITLE, description: SITE.description, path: "/" });

// Structured data so search engines can connect this site to Samantha's
// profiles and school.
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/headshot.jpg`,
  jobTitle: "Growth Product Manager",
  description: SITE.description,
  affiliation: { "@type": "CollegeOrUniversity", name: "UC Berkeley, Haas School of Business" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Privada del Norte" },
  knowsLanguage: ["es", "en"],
  sameAs: [SITE.linkedin, SITE.github],
};

export default function Home() {
  return (
    <div className="selection-ink font-display">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
      <ScrollReveal />
      <Hero />
      <WorkSection />
      <ProjectsSection />
      <AboutSection />
      <ResumeSection />
      <ContactSection />
    </div>
  );
}
