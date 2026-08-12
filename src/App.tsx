import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Impact from "./components/Impact";
import Work from "./components/Work";
import Capabilities from "./components/Capabilities";
import Interests from "./components/Interests";
import Projects from "./components/Projects";
import Roles from "./components/Roles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Impact />
        <Work />
        <About />
        <Capabilities />
        <Interests />
        <Projects />
        <Roles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
