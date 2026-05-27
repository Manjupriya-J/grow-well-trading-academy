import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import FloatingWhatsApp from "./components/FloatingWhatsapp";

import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import CoursesPages from "./pages/CoursesPages";
import Contact from "./pages/Contact";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <div className="overflow-x-hidden">

      {/* Scroll Features */}
      <ScrollToTop />
      <ScrollProgress />

      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/courses"
            element={<CoursesPages />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />
        </Routes>
      </main>

      {/* Floating Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;