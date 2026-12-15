import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import SelectedWork from "./components/SelectedWork";
import WhyWorkWithMe from "./components/WhyWorkWithMe";
import Process from "./components/Process";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectCaseStudy from "./components/ProjectCaseStudy";
import WorkArchive from "./components/WorkArchive";
import { useRouter } from "./context/routerStore";

export default function App() {
  const { pathname } = useRouter();
  const [selectedService, setSelectedService] = useState("");

  const workMatch = pathname.match(/^\/work\/([^/]+)$/);
  const isWorkArchive = pathname === "/work";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Navbar />

      {workMatch ? (
        <ProjectCaseStudy key={workMatch[1]} slug={workMatch[1]} />
      ) : isWorkArchive ? (
        <WorkArchive />
      ) : (
        <main>
          <Hero />
          <Services onSelectService={setSelectedService} />
          <SelectedWork />
          <WhyWorkWithMe />
          <Process />
          <About />
          <Contact
            preselectedService={selectedService}
            onClearService={() => setSelectedService("")}
          />
        </main>
      )}

      <Footer />
    </div>
  );
}
