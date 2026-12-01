import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Reveal from "./components/Reveal";
import Skills from "./components/Skills";

const placeholder = [
  { id: "contact", title: "Contact" },
];

export default function App() {
  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-midnight">
      Skip to content
    </a>
      <Navbar />
      <main id="main">
        <Reveal><Hero/></Reveal>
        <Reveal><About/></Reveal>
        <Reveal><Skills/></Reveal>
        <Reveal><Projects/></Reveal>
        <Reveal><Education/></Reveal>
        <Reveal><Contact/></Reveal>
     </main>
    <Footer/>
    </>
  );
}