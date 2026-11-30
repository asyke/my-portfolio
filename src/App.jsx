import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Stack from "./components/Stack";
import Close from "./components/Close";

function App() {
  return (
    <div id="top" className="site-shell">
      <Header />
      <main id="main" className="site-main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Work />
        <Stack />
        <Close />
      </main>
    </div>
  );
}

export default App;
