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
import NetShareExpoHub from "./components/expo/NetShareExpoHub";
import ExpoCvPage from "./components/expo/ExpoCvPage";
import ExpoPosterPage from "./components/expo/ExpoPosterPage";
import ExpoVideoPage from "./components/expo/ExpoVideoPage";
import NetShareShowcasePage from "./components/showcase/NetShareShowcasePage";
import { EXPO_ROUTES } from "./data/netshareExpoConfig";
import { NETSHARE_SHOWCASE_ROUTE } from "./data/netshareShowcaseData";
import { useRouter } from "./context/routerStore";

export default function App() {
  const { pathname } = useRouter();
  const [selectedService, setSelectedService] = useState("");

  const workMatch = pathname.match(/^\/work\/([^/]+)$/);
  const isWorkArchive = pathname === "/work";

  let content;
  if (pathname === NETSHARE_SHOWCASE_ROUTE) {
    content = <NetShareShowcasePage />;
  } else if (pathname === EXPO_ROUTES.hub) {
    content = <NetShareExpoHub />;
  } else if (pathname === EXPO_ROUTES.hashimCv) {
    content = <ExpoCvPage memberId="hashim" />;
  } else if (pathname === EXPO_ROUTES.saqlainCv) {
    content = <ExpoCvPage memberId="saqlain" />;
  } else if (pathname === EXPO_ROUTES.poster) {
    content = <ExpoPosterPage />;
  } else if (pathname === EXPO_ROUTES.video) {
    content = <ExpoVideoPage />;
  } else if (workMatch) {
    content = <ProjectCaseStudy key={workMatch[1]} slug={workMatch[1]} />;
  } else if (isWorkArchive) {
    content = <WorkArchive />;
  } else {
    content = (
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
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Navbar />
      {content}
      <Footer />
    </div>
  );
}
