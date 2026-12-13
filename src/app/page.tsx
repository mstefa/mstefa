import "./globals.css";
import About from "@/src/components/about/About";
import Services from "@/src/components/services/Services";
import Presentation from "@/src/components/presentation/Presentation";
import NavBar from "@/src/components/navBar/NavBar";
import SocialMedia from "@/src/components/socialmedia/SocialMedia";
import Jobs from "@/src/components/jobs/Jobs";
import Projects from "@/src/components/projects/Projects";
import Contact from "@/src/components/contact/Contact";
import { Footer } from "@/src/components/footer/Footer";
import { LocaleProvider } from "@/src/components/i18n/LocaleProvider";

export default function Home() {
  return (
    <LocaleProvider>
      <div className="App">
        <NavBar />
        <Presentation />
        <About />
        <Services />
        <Jobs />
        <Projects />
        <Contact />
        <SocialMedia />
        <Footer />
      </div>
    </LocaleProvider>
  );
}
