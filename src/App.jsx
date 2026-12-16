import { useCallback, useEffect, useRef, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import CTABanner from "./components/CTABanner";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminApp from "./admin/AdminApp";
import BlogPost from "./Pages/BlogPost";
import ServicePage from "./Pages/ServicePage";
import Products from "./Pages/Products";
import { WhatsAppIcon } from "./components/Icons";
import { WHATSAPP_URL } from "./data/constants";
import { trackClick } from "./lib/analytics";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noreferrer"
    onClick={() => trackClick("whatsapp_float_btn")}
    className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-[#25d366] hover:bg-[#1ebe5b] text-white rounded-full flex items-center justify-center shadow-md transition-colors"
    aria-label="Chat on WhatsApp"
  >
    <WhatsAppIcon className="w-7 h-7" />
  </a>
);

// Sections that load their content from Supabase after the page opens.
const ASYNC_SECTIONS = ["portfolio", "testimonials", "blog"];

// When the page is opened with a hash (e.g. /#portfolio), the browser jumps
// before the sections above it have loaded, so the target ends up in the
// wrong place. Scroll again once every async section has finished loading
// (or after a few seconds, if one is slow).
function useScrollToHashWhenLoaded() {
  const [loaded, setLoaded] = useState(() => new Set());
  const done = useRef(false);

  const markLoaded = useCallback((name) => {
    setLoaded((prev) => (prev.has(name) ? prev : new Set(prev).add(name)));
  }, []);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || done.current) return;

    const scroll = () => {
      if (done.current) return;
      done.current = true;
      // Jump straight there; a smooth scroll on page load feels slow.
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    };

    if (ASYNC_SECTIONS.every((s) => loaded.has(s))) {
      // Web fonts change text heights when they arrive, so wait for them too,
      // then a frame so the newly loaded sections are laid out.
      let frame;
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      fontsReady.then(() => {
        frame = requestAnimationFrame(scroll);
      });
      return () => cancelAnimationFrame(frame);
    }
    const timer = setTimeout(scroll, 4000);
    return () => clearTimeout(timer);
  }, [loaded]);

  return markLoaded;
}

function MainSite() {
  const markLoaded = useScrollToHashWhenLoaded();

  return (
    <div className="font-sans text-ink bg-white">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Services />
        <Portfolio onLoaded={markLoaded} />
        <Process />
        <Testimonials onLoaded={markLoaded} />
        <Blog onLoaded={markLoaded} />
        <About />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  if (window.location.pathname.startsWith("/admin")) {
    return <AdminApp />;
  }

  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/blog/:id" element={<BlogPost />} />
      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}
