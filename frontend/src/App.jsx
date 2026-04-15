import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LiveStats from "./components/LiveStats"; // New import
import About from "./components/About";
import Education from "./components/Education"; // New import
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="relative min-h-screen bg-[#050b14] text-slate-300 font-sans selection:bg-emerald-500/30 overflow-hidden">
      {/* Ambient Glowing Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-600/20 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-800/20 blur-[150px] pointer-events-none"></div>

      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        <Hero />
        <LiveStats /> {/* Added right after Hero */}
        <About />
        <Education /> {/* Added before Projects */}
        <Projects />
        <Contact />
      </main>

      <footer className="relative z-10 py-8 text-center text-slate-500 font-mono text-sm border-t border-white/5 mt-20 bg-[#050b14]/50 backdrop-blur-md">
        <p>Built with ❤️ by Upendra Babu Chaturvedi</p>
      </footer>
    </div>
  );
}

export default App;
