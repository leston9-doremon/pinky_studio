import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-primary font-body">
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Testimonials />
      <Portfolio />
      <About />
      <Footer />
    </main>
  );
}

export default App;
