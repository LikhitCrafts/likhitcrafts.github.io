
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Achievements from "./sections/Achievements";
import Leadership from "./sections/Leadership";
import Events from "./sections/Events";
import Recognition from "./sections/Recognition";
import Hackathons from "./sections/Hackathons";
import Publications from "./sections/Publications";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

import { portfolio } from "./data/portfolio";

export default function App() {
  const { sections } = portfolio;

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {sections.about && <About />}

        {sections.experience && <Experience />}

        {sections.projects && <Projects />}

        {sections.skills && <Skills />}

        {sections.education && <Education />}

        {sections.achievements && <Achievements />}

        {sections.leadership && <Leadership />}

        {sections.events && <Events />}

        {sections.recognition && <Recognition />}

        {sections.hackathons && <Hackathons />}

        {sections.publications && <Publications />}

        {sections.certifications && <Certifications />}

        {sections.contact && <Contact />}
      </main>

      <Footer />
    </>
  );
}
