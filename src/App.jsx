import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Background from "./components/Background";
import Experience from "./components/Experience";
import Stack from "./components/Stack";
import Close from "./components/Close";

function App() {
  return (
    <div id="top" className="site-shell">
      <Header />
      <main className="site-main">
        <Hero />
        <Work />
        <Background />
        <Experience />
        <Stack />
        <Close />
      </main>
    </div>
  );
}

export default App;
