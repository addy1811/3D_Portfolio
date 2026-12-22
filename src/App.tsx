import { AnimatePresence, motion } from "framer-motion";
import { useLayoutEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  type Location,
} from "react-router-dom";
import statues from "./assets/hero-statues.webp";
import { useReducedMotion } from "./hooks/useReducedMotion";
import Certificates from "./pages/Certificates";
import Degree from "./pages/Degree";
import Home from "./pages/Home";
import LoadingScreen from "./sections/LoadingScreen";
import Navbar from "./sections/Navbar";

// Fetched while the loader counts, so the hero's entrance has its artwork.
new Image().src = statues;

/** A new page starts at the top, unless the URL names a section. */
function Page({ children }: { children: React.ReactNode }) {
  const { hash } = useLocation();
  useLayoutEffect(() => {
    // "instant" overrides the smooth scrolling set in CSS.
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    // Only on arrival; later hash changes belong to the navbar.
  }, []);
  return <main>{children}</main>;
}

function PageRoutes({ location }: { location: Location }) {
  return (
    <Page>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/degree" element={<Degree />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Page>
  );
}

/** Pages cross-fade. Opacity only: a transform would unpin fixed children. */
function Pages() {
  const location = useLocation();
  const reduced = useReducedMotion();
  if (reduced) {
    return <PageRoutes key={location.pathname} location={location} />;
  }
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <PageRoutes location={location} />
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  // Held above the router, so the loader runs once per visit. Nothing else is
  // mounted meanwhile: the page behind cannot scroll or take focus.
  const [loading, setLoading] = useState(true);
  if (loading) return <LoadingScreen onComplete={() => setLoading(false)} />;

  return (
    <BrowserRouter basename="/3D_Portfolio">
      <Navbar />
      <Pages />
    </BrowserRouter>
  );
}
