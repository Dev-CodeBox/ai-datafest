import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="min-h-screen">
          <Hero />
        </section>
      </main>
    </>
  );
}

export default App;
