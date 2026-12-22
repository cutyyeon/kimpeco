import About from "./components/About";
import Article from "./components/Article";
import Closing from "./components/Closing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Project from "./components/Project";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Project />
      <Article />
      <Closing />
      <Contact />
      <Footer />
    </main>
  );
}
