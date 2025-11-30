import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Documents from "./pages/Documents";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* Each section has spacing for scrollable layout */}
        <section id="home" className="section-spacing">
          <Home />
        </section>

        <section id="documents" className="section-spacing">
          <Documents />
        </section>

        <section id="about" className="section-spacing">
          <About />
        </section>

        <section id="contact" className="section-spacing">
          <Contact />
        </section>
      </main>
    </>
  );
}

export default App;
