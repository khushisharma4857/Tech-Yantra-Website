import { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import HomePage from "./pages/HomePage";
// Route-level splitting: homepage visitors should not download the
// portfolio/service page code before first paint.
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const FaqPage = lazy(() => import("./pages/ContentPages").then(m => ({ default: m.FaqPage })));
const GuidesPage = lazy(() => import("./pages/ContentPages").then(m => ({ default: m.GuidesPage })));
const GuidePage = lazy(() => import("./pages/ContentPages").then(m => ({ default: m.GuidePage })));
import NotFoundPage from "./pages/NotFoundPage";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { Preloader } from "./components/CrazyFX";

const Antigravity = lazy(() => import("./components/Antigravity"));

function App() {
  const location = useLocation();
  // Scroll progress bar: spring-smoothed so it glides instead of jittering
  // with every touch-scroll tick on a phone.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  // Phones get a lighter particle field instead of none at all — the
  // background used to be display:none under 600px, which is part of why
  // the site felt static on mobile.
  const isSmallScreen =
    typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches;

  return (
    <HelmetProvider>
      <Preloader />
      <ScrollToTop />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      {/* Keyboard users can jump straight past the decorative background and
          nav into the page content. */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Purely decorative: if WebGL is unavailable or the chunk fails to
          load, the site must still render normally. */}
      <ErrorBoundary>
        <div className="antigravity-background" aria-hidden="true">
          <Suspense fallback={null}>
            <Antigravity
              count={isSmallScreen ? 42 : 80}
              magnetRadius={18}
              ringRadius={8}
              waveSpeed={1.2}
              waveAmplitude={1.2}
              particleSize={0.6}
              lerpSpeed={0.5}
              color="#E30613"
              opacity={0.28}
              autoAnimate
              particleVariance={1}
              rotationSpeed={0.4}
              depthFactor={1}
              pulseSpeed={5}
              particleShape="sphere"
              fieldStrength={15}
            />
          </Suspense>
        </div>
      </ErrorBoundary>

      <div className="website-content">
        <AnimatePresence mode="wait">
          <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/:slug" element={<GuidePage />} />
            {/* Contact lives as a homepage section; /contact is the URL
                people type and share, so send it there instead of 404ing. */}
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </AnimatePresence>

        {/* Must live inside .website-content: that wrapper has z-index:1 and
            so forms a stacking context. Rendered as a sibling of it, this
            button painted above the open menu overlay no matter how high the
            overlay's z-index was raised. */}
        <WhatsAppButton />
      </div>
    </HelmetProvider>
  );
}

export default App;
