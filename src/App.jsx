import { HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Home from "./pages/Home.jsx";
import Basics from "./pages/Basics.jsx";
import Lookup from "./pages/Lookup.jsx";
import FunctionPage from "./pages/FunctionPage.jsx";
import Practice from "./pages/Practice.jsx";
import Quiz from "./pages/Quiz.jsx";
import Cheatsheet from "./pages/Cheatsheet.jsx";
import CMFloatAd from "./cmFloatAd.jsx";

/** Scrolls to the top of the page on every route change, matching the original site's page-switch behaviour. */
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

function HomeHero() {
  const location = useLocation();
  return location.pathname === "/" ? <Hero /> : null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <HomeHero />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/basics" element={<Basics />} />
          <Route path="/lookup" element={<Lookup />} />
          <Route path="/fn/:id" element={<FunctionPage />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/prac/:slug" element={<Practice />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/cheatsheet" element={<Cheatsheet />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CMFloatAd />
    </HashRouter>
  );
}
