
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import CursorGlow from "./components/CursorGlow";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";

import "./index.css";

// SCROLL PROGRESS BAR
function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

// BACK TO TOP BUTTON
function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 300);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="back-to-top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ y: -5, scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Back to top"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// THEME TOGGLE
function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light-theme", light);

    return () => {
      document.body.classList.remove("light-theme");
    };
  }, [light]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setLight(!light)}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {light ? "🌙" : "☀️"}
    </button>
  );
}

// ALL PAGE ROUTES
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      {/* PREMIUM LOADING SCREEN */}
      <Preloader />

      {/* CURSOR GLOW */}
      <CursorGlow />

      {/* SCROLL PROGRESS */}
      <ScrollProgress />

      {/* NAVIGATION */}
      <Navbar />

      {/* THEME BUTTON */}
      <ThemeToggle />

      {/* PAGE ANIMATIONS */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      {/* BACK TO TOP */}
      <BackToTop />

      {/* FOOTER */}
      <footer className="footer">
        © 2026 Samyuktha V · All Rights Reserved
      </footer>
    </>
  );
}

// MAIN APP
export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
