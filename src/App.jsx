import About from "./components/About";
import Contact from "./components/Contacts";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";


function App() {
  return (
    <div className="bg-gray-900 text-white font-sans">
      {/* <Header />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer /> */}
      <Header />
      <Home />
      <About />
      <Skills />
      <Education /> 
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
