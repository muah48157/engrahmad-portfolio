import Hero from "@/components/Hero";
import ProofMetrics from "@/components/ProofMetrics";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import AdditionalProjects from "@/components/AdditionalProjects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main id="main-content">
      {/* 1. Hero: Value Proposition & Interactive Architecture Visual */}
      <Hero />

      {/* 2. Proof Metrics: Quantitative Track Record */}
      <ProofMetrics />

      {/* 3. Featured Mobile Projects: 5 Production Flutter Applications */}
      <Projects />

      {/* 4. About: Engineering Philosophy & Technical Background */}
      <About />

      {/* 5. Professional Experience: Employment Timeline & Deliveries */}
      <Experience />

      {/* 6. Technical Skills: 8 Product-Centric Capability Domains */}
      <Skills />

      {/* 7. Additional Engineering Projects: Systems & Desktop Applications */}
      <AdditionalProjects />

      {/* 8. Education, Certifications & Recognition: Formal Credentials */}
      <Achievements />

      {/* 9. Contact: Channels, Copy Email & Remote Availability */}
      <Contact />
    </main>
  );
}
