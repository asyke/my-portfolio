import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Stack from "./components/Stack";
import Close from "./components/Close";

function App() {
  return (
    <div id="top" className="site-shell">
      <Header />
      <main className="site-main">
        <Hero />
        <Work />
        <Stack />
        <Close />
      </main>
    </div>
  );
}

export default App;
