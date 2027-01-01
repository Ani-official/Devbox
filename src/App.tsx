import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ConsentBanner from "./components/ConsentBanner";
import { replayEarlyInput } from "./lib/earlyInput";

function App() {
  // Runs after the pages' own effects, so typed text wins over a saved value.
  useEffect(replayEarlyInput, []);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-[110] rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="container-page flex-1 py-8 outline-none md:py-10">
        <Outlet />
      </main>
      <Footer />
      <ConsentBanner />
      <ScrollRestoration />
    </div>
  );
}

export default App;
