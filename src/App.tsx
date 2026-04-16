import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ExperienceSection from "./components/Experience";
import Skills from "./components/Skills";
import EducationSection from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {
  personalInfo,
  projects,
  categories,
  experiences,
  skills,
  skillsTitles,
  education,
  showSection,
} from "./data/portfolio";
import { ThemeProvider } from "./components/ThemeProvider";
import Services from "./components/Services";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <Navbar />
        {showSection.hero && (
          <div id="home">
            <Hero data={personalInfo} />
          </div>
        )}
        {showSection.projects && (
          <div id="projects">
            <Projects projects={projects} categories={categories} />
          </div>
        )}

        {showSection.experience && (
          <div id="experience">
            <ExperienceSection experiences={experiences} />
          </div>
        )}
        {showSection.services && (
          <div id="services">
            <Services />
          </div>
        )}
        {showSection.skills && (
          <div id="skills">
            <Skills skills={skills} skillsTitles={skillsTitles} />
          </div>
        )}
        {showSection.education && (
          <div id="education">
            <EducationSection education={education} />
          </div>
        )}
        {showSection.hero && (
          <div id="contact">
            <Contact data={personalInfo} />
          </div>
        )}
        <Footer data={personalInfo} />
      </div>
    </ThemeProvider>
  );
}

export default App;
