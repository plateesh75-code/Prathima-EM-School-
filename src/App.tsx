import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Academics from './components/Academics';
import Features from './components/Features';
import Admissions from './components/Admissions';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import ActionButtons from './components/ActionButtons';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-school-orange/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Academics />
        <Features />
        <Admissions />
        <Gallery />
      </main>
      <Contact />
      <ActionButtons />
    </div>
  );
}
